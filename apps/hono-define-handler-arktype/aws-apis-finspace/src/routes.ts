import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IdTypeSchema = type('string')
  .and(/^[a-zA-Z0-9]{1,26}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))

export type IdType = typeof IdTypeSchema.infer

export const EnvironmentArnSchema = type('string')
  .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type EnvironmentArn = typeof EnvironmentArnSchema.infer

export const UrlSchema = type('string')
  .and(/^https?:\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Url = typeof UrlSchema.infer

export const CreateEnvironmentResponseSchema = type({
  'environmentId?': type(IdTypeSchema).and(
    type('unknown').describe('The unique identifier for FinSpace environment that you created.'),
  ),
  'environmentArn?': type(EnvironmentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the FinSpace environment that you created.',
    ),
  ),
  'environmentUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The sign-in url for the web application of the FinSpace environment you created.',
    ),
  ),
})

export type CreateEnvironmentResponse = typeof CreateEnvironmentResponseSchema.infer

export const TagValueSchema = type('string')
  .and(/^[a-zA-Z0-9+-=._:@ ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const SamlMetadataDocumentSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))

export type SamlMetadataDocument = typeof SamlMetadataDocumentSchema.infer

export const UrnSchema = type('string')
  .and(/^[A-Za-z0-9._\-:\/#\+]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Urn = typeof UrnSchema.infer

export const FederationProviderNameSchema = type('string')
  .and(/[^_\p{Z}][\p{L}\p{M}\p{S}\p{N}\p{P}][^_\p{Z}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type FederationProviderName = typeof FederationProviderNameSchema.infer

export const AttributeMapSchema = type({ '[string]': UrlSchema })

export type AttributeMap = typeof AttributeMapSchema.infer

export const EmailIdSchema = type('string')
  .and(/[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EmailId = typeof EmailIdSchema.infer

export const NameStringSchema = type('string')
  .and(/^[a-zA-Z0-9]{1,50}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type NameString = typeof NameStringSchema.infer

export const DataBundleArnSchema = type('string')
  .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d*:data-bundle\/[0-9A-Za-z_-]{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The Amazon Resource Name (ARN) of the data bundle.')

export type DataBundleArn = typeof DataBundleArnSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DeleteEnvironmentResponseSchema = type({})

export type DeleteEnvironmentResponse = typeof DeleteEnvironmentResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const EnvironmentNameSchema = type('string')
  .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EnvironmentName = typeof EnvironmentNameSchema.infer

export const EnvironmentStatusSchema = type(
  "'CREATE_REQUESTED' | 'CREATING' | 'CREATED' | 'DELETE_REQUESTED' | 'DELETING' | 'DELETED' | 'FAILED_CREATION' | 'RETRY_DELETION' | 'FAILED_DELETION' | 'SUSPENDED'",
)

export type EnvironmentStatus = typeof EnvironmentStatusSchema.infer

export const DescriptionSchema = type('string')
  .and(/^[a-zA-Z0-9. ]{1,1000}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Description = typeof DescriptionSchema.infer

export const SmsDomainUrlSchema = type('string')
  .and(/^[a-zA-Z-0-9-:\/.]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SmsDomainUrl = typeof SmsDomainUrlSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(/^[a-zA-Z-0-9-:\/]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const FederationModeSchema = type("'FEDERATED' | 'LOCAL'")

export type FederationMode = typeof FederationModeSchema.infer

export const FederationParametersSchema = type({
  'samlMetadataDocument?': type(SamlMetadataDocumentSchema).and(
    type('unknown').describe('SAML 2.0 Metadata document from identity provider (IdP).'),
  ),
  'samlMetadataURL?': type(UrlSchema).and(
    type('unknown').describe(
      'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
    ),
  ),
  'applicationCallBackURL?': type(UrlSchema).and(
    type('unknown').describe(
      'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
    ),
  ),
  'federationURN?': type(UrnSchema).and(
    type('unknown').describe(
      'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
    ),
  ),
  'federationProviderName?': type(FederationProviderNameSchema).and(
    type('unknown').describe('Name of the identity provider (IdP).'),
  ),
  'attributeMap?': type(AttributeMapSchema).and(
    type('unknown').describe(
      'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
    ),
  ),
}).describe('Configuration information when authentication mode is FEDERATED.')

export type FederationParameters = typeof FederationParametersSchema.infer

export const EnvironmentSchema = type({
  'name?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the FinSpace environment.'),
  ),
  'environmentId?': type(IdTypeSchema).and(
    type('unknown').describe('The identifier of the FinSpace environment.'),
  ),
  'awsAccountId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The ID of the AWS account in which the FinSpace environment is created.',
    ),
  ),
  'status?': type(EnvironmentStatusSchema).and(
    type('unknown').describe('The current status of creation of the FinSpace environment.'),
  ),
  'environmentUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The sign-in url for the web application of your FinSpace environment.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the FinSpace environment.'),
  ),
  'environmentArn?': type(EnvironmentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of your FinSpace environment.'),
  ),
  'sageMakerStudioDomainUrl?': type(SmsDomainUrlSchema).and(
    type('unknown').describe(
      'The url of the integrated FinSpace notebook environment in your web application.',
    ),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe('The KMS key id used to encrypt in the FinSpace environment.'),
  ),
  'dedicatedServiceAccountId?': type(IdTypeSchema).and(
    type('unknown').describe(
      'The AWS account ID of the dedicated service account associated with your FinSpace environment.',
    ),
  ),
  'federationMode?': type(FederationModeSchema).and(
    type('unknown').describe('The authentication mode for the environment.'),
  ),
  'federationParameters?': type(FederationParametersSchema).and(
    type('unknown').describe('Configuration information when authentication mode is FEDERATED.'),
  ),
}).describe('Represents an FinSpace environment.')

export type Environment = typeof EnvironmentSchema.infer

export const GetEnvironmentResponseSchema = type({
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe('The name of the FinSpace environment.'),
  ),
})

export type GetEnvironmentResponse = typeof GetEnvironmentResponseSchema.infer

export const EnvironmentListSchema = type(EnvironmentSchema).array()

export type EnvironmentList = typeof EnvironmentListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListEnvironmentsResponseSchema = type({
  'environments?': type(EnvironmentListSchema).and(
    type('unknown').describe('A list of all of your FinSpace environments.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
})

export type ListEnvironmentsResponse = typeof ListEnvironmentsResponseSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('A list of all tags for a resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateEnvironmentResponseSchema = type({
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe('Returns the FinSpace environment object.'),
  ),
})

export type UpdateEnvironmentResponse = typeof UpdateEnvironmentResponseSchema.infer

export const SuperuserParametersSchema = type({
  emailAddress: type(EmailIdSchema).and(
    type('unknown').describe('The email address of the superuser.'),
  ),
  firstName: type(NameStringSchema).and(
    type('unknown').describe('The first name of the superuser.'),
  ),
  lastName: type(NameStringSchema).and(type('unknown').describe('The last name of the superuser.')),
}).describe('Configuration information for the superuser.')

export type SuperuserParameters = typeof SuperuserParametersSchema.infer

export const DataBundleArnsSchema = type(DataBundleArnSchema).array()

export type DataBundleArns = typeof DataBundleArnsSchema.infer

export const CreateEnvironmentRequestSchema = type({
  name: type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the FinSpace environment to be created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the FinSpace environment to be created.'),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe('The KMS key id to encrypt your data in the FinSpace environment.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Add tags to your FinSpace environment.'),
  ),
  'federationMode?': type(FederationModeSchema).and(
    type('unknown').describe(
      '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
    ),
  ),
  'federationParameters?': type(FederationParametersSchema).and(
    type('unknown').describe('Configuration information when authentication mode is FEDERATED.'),
  ),
  'superuserParameters?': type(SuperuserParametersSchema).and(
    type('unknown').describe('Configuration information for the superuser.'),
  ),
  'dataBundles?': type(DataBundleArnsSchema).and(
    type('unknown').describe(
      '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
    ),
  ),
})

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequestSchema.infer

export const DeleteEnvironmentRequestSchema = type({})

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequestSchema.infer

export const FederationAttributeKeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type FederationAttributeKey = typeof FederationAttributeKeySchema.infer

export const GetEnvironmentRequestSchema = type({})

export type GetEnvironmentRequest = typeof GetEnvironmentRequestSchema.infer

export const ResultLimitSchema = type('number.integer >= 0 & number.integer <= 100')

export type ResultLimit = typeof ResultLimitSchema.infer

export const ListEnvironmentsRequestSchema = type({})

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe('One or more tags to be assigned to the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateEnvironmentRequestSchema = type({
  'name?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the environment.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the environment.'),
  ),
  'federationMode?': type(FederationModeSchema).and(
    type('unknown').describe(
      '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
    ),
  ),
  'federationParameters?': FederationParametersSchema,
})

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequestSchema.infer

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

export const getEnvironmentHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListEnvironmentsResponseSchema['~standard'] },
})

export const postEnvironmentHandler = defineHandler({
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
      name: type('string')
        .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the FinSpace environment to be created.'),
      'description?': type('string')
        .and(/^[a-zA-Z0-9. ]{1,1000}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the FinSpace environment to be created.'),
      'kmsKeyId?': type('string')
        .and(/^[a-zA-Z-0-9-:\/]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The KMS key id to encrypt your data in the FinSpace environment.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Add tags to your FinSpace environment.',
      ),
      'federationMode?': type("'FEDERATED' | 'LOCAL'").describe(
        '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
      ),
      'federationParameters?': type({
        'samlMetadataDocument?': type(SamlMetadataDocumentSchema).and(
          type('unknown').describe('SAML 2.0 Metadata document from identity provider (IdP).'),
        ),
        'samlMetadataURL?': type(UrlSchema).and(
          type('unknown').describe(
            'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
          ),
        ),
        'applicationCallBackURL?': type(UrlSchema).and(
          type('unknown').describe(
            'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
          ),
        ),
        'federationURN?': type(UrnSchema).and(
          type('unknown').describe(
            'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
          ),
        ),
        'federationProviderName?': type(FederationProviderNameSchema).and(
          type('unknown').describe('Name of the identity provider (IdP).'),
        ),
        'attributeMap?': type(AttributeMapSchema).and(
          type('unknown').describe(
            'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
          ),
        ),
      }).describe('Configuration information when authentication mode is FEDERATED.'),
      'superuserParameters?': type({
        'emailAddress?': type(EmailIdSchema).and(
          type('unknown').describe('The email address of the superuser.'),
        ),
        'firstName?': type(NameStringSchema).and(
          type('unknown').describe('The first name of the superuser.'),
        ),
        'lastName?': type(NameStringSchema).and(
          type('unknown').describe('The last name of the superuser.'),
        ),
      }).describe('Configuration information for the superuser.'),
      'dataBundles?': type(DataBundleArnSchema)
        .array()
        .describe(
          '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateEnvironmentResponseSchema['~standard'] },
})

export const getEnvironmentEnvironmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: type('string')
        .and(/^[a-zA-Z0-9]{1,26}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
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
  response: { '~standard': GetEnvironmentResponseSchema['~standard'] },
})

export const putEnvironmentEnvironmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: type('string')
        .and(/^[a-zA-Z0-9]{1,26}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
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
      'name?': type('string')
        .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the environment.'),
      'description?': type('string')
        .and(/^[a-zA-Z0-9. ]{1,1000}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the environment.'),
      'federationMode?': type("'FEDERATED' | 'LOCAL'").describe(
        '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
      ),
      'federationParameters?': type({
        'samlMetadataDocument?': type(SamlMetadataDocumentSchema).and(
          type('unknown').describe('SAML 2.0 Metadata document from identity provider (IdP).'),
        ),
        'samlMetadataURL?': type(UrlSchema).and(
          type('unknown').describe(
            'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
          ),
        ),
        'applicationCallBackURL?': type(UrlSchema).and(
          type('unknown').describe(
            'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
          ),
        ),
        'federationURN?': type(UrnSchema).and(
          type('unknown').describe(
            'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
          ),
        ),
        'federationProviderName?': type(FederationProviderNameSchema).and(
          type('unknown').describe('Name of the identity provider (IdP).'),
        ),
        'attributeMap?': type(AttributeMapSchema).and(
          type('unknown').describe(
            'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
          ),
        ),
      }).describe('Configuration information when authentication mode is FEDERATED.'),
    })['~standard'],
  },
  response: { '~standard': UpdateEnvironmentResponseSchema['~standard'] },
})

export const deleteEnvironmentEnvironmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: type('string')
        .and(/^[a-zA-Z0-9]{1,26}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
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
  response: { '~standard': DeleteEnvironmentResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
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
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'One or more tags to be assigned to the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
