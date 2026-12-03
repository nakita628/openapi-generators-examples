import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IdTypeSchema = type('string')
  .and(/^[a-zA-Z0-9]{1,26}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
  .configure({ ref: 'IdType' })

export type IdType = typeof IdTypeSchema.infer

export const EnvironmentArnSchema = type('string')
  .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'EnvironmentArn' })

export type EnvironmentArn = typeof EnvironmentArnSchema.infer

export const UrlSchema = type('string')
  .and(/^https?:\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'url' })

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
}).configure({ ref: 'CreateEnvironmentResponse' })

export type CreateEnvironmentResponse = typeof CreateEnvironmentResponseSchema.infer

export const TagValueSchema = type('string')
  .and(/^[a-zA-Z0-9+-=._:@ ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const SamlMetadataDocumentSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1000 || ctx.mustBe('at least 1000 characters'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))
  .configure({ ref: 'SamlMetadataDocument' })

export type SamlMetadataDocument = typeof SamlMetadataDocumentSchema.infer

export const UrnSchema = type('string')
  .and(/^[A-Za-z0-9._\-:\/#\+]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'urn' })

export type Urn = typeof UrnSchema.infer

export const FederationProviderNameSchema = type('string')
  .and(/[^_\p{Z}][\p{L}\p{M}\p{S}\p{N}\p{P}][^_\p{Z}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'FederationProviderName' })

export type FederationProviderName = typeof FederationProviderNameSchema.infer

export const AttributeMapSchema = type({ '[string]': UrlSchema }).configure({ ref: 'AttributeMap' })

export type AttributeMap = typeof AttributeMapSchema.infer

export const EmailIdSchema = type('string')
  .and(/[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'EmailId' })

export type EmailId = typeof EmailIdSchema.infer

export const NameStringSchema = type('string')
  .and(/^[a-zA-Z0-9]{1,50}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'NameString' })

export type NameString = typeof NameStringSchema.infer

export const DataBundleArnSchema = type('string')
  .and(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d*:data-bundle\/[0-9A-Za-z_-]{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The Amazon Resource Name (ARN) of the data bundle.')
  .configure({ ref: 'DataBundleArn' })

export type DataBundleArn = typeof DataBundleArnSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DeleteEnvironmentResponseSchema = type({}).configure({
  ref: 'DeleteEnvironmentResponse',
})

export type DeleteEnvironmentResponse = typeof DeleteEnvironmentResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const EnvironmentNameSchema = type('string')
  .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'EnvironmentName' })

export type EnvironmentName = typeof EnvironmentNameSchema.infer

export const EnvironmentStatusSchema = type(
  "'CREATE_REQUESTED' | 'CREATING' | 'CREATED' | 'DELETE_REQUESTED' | 'DELETING' | 'DELETED' | 'FAILED_CREATION' | 'RETRY_DELETION' | 'FAILED_DELETION' | 'SUSPENDED'",
).configure({ ref: 'EnvironmentStatus' })

export type EnvironmentStatus = typeof EnvironmentStatusSchema.infer

export const DescriptionSchema = type('string')
  .and(/^[a-zA-Z0-9. ]{1,1000}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const SmsDomainUrlSchema = type('string')
  .and(/^[a-zA-Z-0-9-:\/.]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'SmsDomainUrl' })

export type SmsDomainUrl = typeof SmsDomainUrlSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(/^[a-zA-Z-0-9-:\/]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'KmsKeyId' })

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const FederationModeSchema = type("'FEDERATED' | 'LOCAL'").configure({
  ref: 'FederationMode',
})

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
})
  .describe('Configuration information when authentication mode is FEDERATED.')
  .configure({ ref: 'FederationParameters' })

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
})
  .describe('Represents an FinSpace environment.')
  .configure({ ref: 'Environment' })

export type Environment = typeof EnvironmentSchema.infer

export const GetEnvironmentResponseSchema = type({
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe('The name of the FinSpace environment.'),
  ),
}).configure({ ref: 'GetEnvironmentResponse' })

export type GetEnvironmentResponse = typeof GetEnvironmentResponseSchema.infer

export const EnvironmentListSchema = type(EnvironmentSchema)
  .array()
  .configure({ ref: 'EnvironmentList' })

export type EnvironmentList = typeof EnvironmentListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'PaginationToken' })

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
}).configure({ ref: 'ListEnvironmentsResponse' })

export type ListEnvironmentsResponse = typeof ListEnvironmentsResponseSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('A list of all tags for a resource.')),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdateEnvironmentResponseSchema = type({
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe('Returns the FinSpace environment object.'),
  ),
}).configure({ ref: 'UpdateEnvironmentResponse' })

export type UpdateEnvironmentResponse = typeof UpdateEnvironmentResponseSchema.infer

export const SuperuserParametersSchema = type({
  emailAddress: type(EmailIdSchema).and(
    type('unknown').describe('The email address of the superuser.'),
  ),
  firstName: type(NameStringSchema).and(
    type('unknown').describe('The first name of the superuser.'),
  ),
  lastName: type(NameStringSchema).and(type('unknown').describe('The last name of the superuser.')),
})
  .describe('Configuration information for the superuser.')
  .configure({ ref: 'SuperuserParameters' })

export type SuperuserParameters = typeof SuperuserParametersSchema.infer

export const DataBundleArnsSchema = type(DataBundleArnSchema)
  .array()
  .configure({ ref: 'DataBundleArns' })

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
}).configure({ ref: 'CreateEnvironmentRequest' })

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequestSchema.infer

export const DeleteEnvironmentRequestSchema = type({}).configure({
  ref: 'DeleteEnvironmentRequest',
})

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequestSchema.infer

export const FederationAttributeKeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'FederationAttributeKey' })

export type FederationAttributeKey = typeof FederationAttributeKeySchema.infer

export const GetEnvironmentRequestSchema = type({}).configure({ ref: 'GetEnvironmentRequest' })

export type GetEnvironmentRequest = typeof GetEnvironmentRequestSchema.infer

export const ResultLimitSchema = type('number.integer >= 0 & number.integer <= 100').configure({
  ref: 'ResultLimit',
})

export type ResultLimit = typeof ResultLimitSchema.infer

export const ListEnvironmentsRequestSchema = type({}).configure({ ref: 'ListEnvironmentsRequest' })

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe('One or more tags to be assigned to the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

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
}).configure({ ref: 'UpdateEnvironmentRequest' })

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequestSchema.infer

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
