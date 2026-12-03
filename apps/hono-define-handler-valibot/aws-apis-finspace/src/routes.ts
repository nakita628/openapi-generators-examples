import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IdTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]{1,26}$/),
  v.minCodePoints(1),
  v.maxCodePoints(26),
)

export type IdType = v.InferOutput<typeof IdTypeSchema>

export const EnvironmentArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type EnvironmentArn = v.InferOutput<typeof EnvironmentArnSchema>

export const UrlSchema = v.pipe(
  v.string(),
  v.regex(/^https?:\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const CreateEnvironmentResponseSchema = v.partial(
  v.object({
    environmentId: v.intersect([
      IdTypeSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for FinSpace environment that you created.'),
      ),
    ]),
    environmentArn: v.intersect([
      EnvironmentArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the FinSpace environment that you created.',
        ),
      ),
    ]),
    environmentUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sign-in url for the web application of the FinSpace environment you created.',
        ),
      ),
    ]),
  }),
)

export type CreateEnvironmentResponse = v.InferOutput<typeof CreateEnvironmentResponseSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+-=._:@ ]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const SamlMetadataDocumentSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1000),
  v.maxCodePoints(10000000),
)

export type SamlMetadataDocument = v.InferOutput<typeof SamlMetadataDocumentSchema>

export const UrnSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9._\-:\/#\+]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Urn = v.InferOutput<typeof UrnSchema>

export const FederationProviderNameSchema = v.pipe(
  v.string(),
  v.regex(/[^_\p{Z}][\p{L}\p{M}\p{S}\p{N}\p{P}][^_\p{Z}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type FederationProviderName = v.InferOutput<typeof FederationProviderNameSchema>

export const AttributeMapSchema = v.record(v.string(), UrlSchema)

export type AttributeMap = v.InferOutput<typeof AttributeMapSchema>

export const EmailIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type EmailId = v.InferOutput<typeof EmailIdSchema>

export const NameStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]{1,50}$/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type NameString = v.InferOutput<typeof NameStringSchema>

export const DataBundleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d*:data-bundle\/[0-9A-Za-z_-]{1,128}$/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.description('The Amazon Resource Name (ARN) of the data bundle.'),
)

export type DataBundleArn = v.InferOutput<typeof DataBundleArnSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DeleteEnvironmentResponseSchema = v.partial(v.object({}))

export type DeleteEnvironmentResponse = v.InferOutput<typeof DeleteEnvironmentResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type EnvironmentName = v.InferOutput<typeof EnvironmentNameSchema>

export const EnvironmentStatusSchema = v.picklist([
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
])

export type EnvironmentStatus = v.InferOutput<typeof EnvironmentStatusSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9. ]{1,1000}$/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const SmsDomainUrlSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z-0-9-:\/.]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type SmsDomainUrl = v.InferOutput<typeof SmsDomainUrlSchema>

export const KmsKeyIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z-0-9-:\/]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const FederationModeSchema = v.picklist(['FEDERATED', 'LOCAL'])

export type FederationMode = v.InferOutput<typeof FederationModeSchema>

export const FederationParametersSchema = v.pipe(
  v.partial(
    v.object({
      samlMetadataDocument: v.intersect([
        SamlMetadataDocumentSchema,
        v.pipe(v.any(), v.description('SAML 2.0 Metadata document from identity provider (IdP).')),
      ]),
      samlMetadataURL: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
          ),
        ),
      ]),
      applicationCallBackURL: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
          ),
        ),
      ]),
      federationURN: v.intersect([
        UrnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
          ),
        ),
      ]),
      federationProviderName: v.intersect([
        FederationProviderNameSchema,
        v.pipe(v.any(), v.description('Name of the identity provider (IdP).')),
      ]),
      attributeMap: v.intersect([
        AttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration information when authentication mode is FEDERATED.'),
)

export type FederationParameters = v.InferOutput<typeof FederationParametersSchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('The name of the FinSpace environment.')),
      ]),
      environmentId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The identifier of the FinSpace environment.')),
      ]),
      awsAccountId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the AWS account in which the FinSpace environment is created.'),
        ),
      ]),
      status: v.intersect([
        EnvironmentStatusSchema,
        v.pipe(
          v.any(),
          v.description('The current status of creation of the FinSpace environment.'),
        ),
      ]),
      environmentUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description('The sign-in url for the web application of your FinSpace environment.'),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the FinSpace environment.')),
      ]),
      environmentArn: v.intersect([
        EnvironmentArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of your FinSpace environment.'),
        ),
      ]),
      sageMakerStudioDomainUrl: v.intersect([
        SmsDomainUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The url of the integrated FinSpace notebook environment in your web application.',
          ),
        ),
      ]),
      kmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description('The KMS key id used to encrypt in the FinSpace environment.'),
        ),
      ]),
      dedicatedServiceAccountId: v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS account ID of the dedicated service account associated with your FinSpace environment.',
          ),
        ),
      ]),
      federationMode: v.intersect([
        FederationModeSchema,
        v.pipe(v.any(), v.description('The authentication mode for the environment.')),
      ]),
      federationParameters: v.intersect([
        FederationParametersSchema,
        v.pipe(
          v.any(),
          v.description('Configuration information when authentication mode is FEDERATED.'),
        ),
      ]),
    }),
  ),
  v.description('Represents an FinSpace environment.'),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const GetEnvironmentResponseSchema = v.partial(
  v.object({
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(v.any(), v.description('The name of the FinSpace environment.')),
    ]),
  }),
)

export type GetEnvironmentResponse = v.InferOutput<typeof GetEnvironmentResponseSchema>

export const EnvironmentListSchema = v.array(EnvironmentSchema)

export type EnvironmentList = v.InferOutput<typeof EnvironmentListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListEnvironmentsResponseSchema = v.partial(
  v.object({
    environments: v.intersect([
      EnvironmentListSchema,
      v.pipe(v.any(), v.description('A list of all of your FinSpace environments.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListEnvironmentsResponse = v.InferOutput<typeof ListEnvironmentsResponseSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('A list of all tags for a resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateEnvironmentResponseSchema = v.partial(
  v.object({
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(v.any(), v.description('Returns the FinSpace environment object.')),
    ]),
  }),
)

export type UpdateEnvironmentResponse = v.InferOutput<typeof UpdateEnvironmentResponseSchema>

export const SuperuserParametersSchema = v.pipe(
  v.object({
    emailAddress: v.intersect([
      EmailIdSchema,
      v.pipe(v.any(), v.description('The email address of the superuser.')),
    ]),
    firstName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The first name of the superuser.')),
    ]),
    lastName: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The last name of the superuser.')),
    ]),
  }),
  v.description('Configuration information for the superuser.'),
)

export type SuperuserParameters = v.InferOutput<typeof SuperuserParametersSchema>

export const DataBundleArnsSchema = v.array(DataBundleArnSchema)

export type DataBundleArns = v.InferOutput<typeof DataBundleArnsSchema>

export const CreateEnvironmentRequestSchema = v.object({
  name: v.intersect([
    EnvironmentNameSchema,
    v.pipe(v.any(), v.description('The name of the FinSpace environment to be created.')),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the FinSpace environment to be created.')),
    ]),
  ),
  kmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description('The KMS key id to encrypt your data in the FinSpace environment.'),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Add tags to your FinSpace environment.')),
    ]),
  ),
  federationMode: v.optional(
    v.intersect([
      FederationModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  federationParameters: v.optional(
    v.intersect([
      FederationParametersSchema,
      v.pipe(
        v.any(),
        v.description('Configuration information when authentication mode is FEDERATED.'),
      ),
    ]),
  ),
  superuserParameters: v.optional(
    v.intersect([
      SuperuserParametersSchema,
      v.pipe(v.any(), v.description('Configuration information for the superuser.')),
    ]),
  ),
  dataBundles: v.optional(
    v.intersect([
      DataBundleArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateEnvironmentRequest = v.InferOutput<typeof CreateEnvironmentRequestSchema>

export const DeleteEnvironmentRequestSchema = v.partial(v.object({}))

export type DeleteEnvironmentRequest = v.InferOutput<typeof DeleteEnvironmentRequestSchema>

export const FederationAttributeKeySchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type FederationAttributeKey = v.InferOutput<typeof FederationAttributeKeySchema>

export const GetEnvironmentRequestSchema = v.partial(v.object({}))

export type GetEnvironmentRequest = v.InferOutput<typeof GetEnvironmentRequestSchema>

export const ResultLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type ResultLimit = v.InferOutput<typeof ResultLimitSchema>

export const ListEnvironmentsRequestSchema = v.partial(v.object({}))

export type ListEnvironmentsRequest = v.InferOutput<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('One or more tags to be assigned to the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      EnvironmentNameSchema,
      v.pipe(v.any(), v.description('The name of the environment.')),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the environment.')),
    ]),
    federationMode: v.intersect([
      FederationModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
      ),
    ]),
    federationParameters: FederationParametersSchema,
  }),
)

export type UpdateEnvironmentRequest = v.InferOutput<typeof UpdateEnvironmentRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getEnvironmentHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(100),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListEnvironmentsResponseSchema,
})

export const postEnvironmentHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description('The name of the FinSpace environment to be created.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9. ]{1,1000}$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
        v.description('The description of the FinSpace environment to be created.'),
      ),
    ),
    kmsKeyId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z-0-9-:\/]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
        v.description('The KMS key id to encrypt your data in the FinSpace environment.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Add tags to your FinSpace environment.'),
      ),
    ),
    federationMode: v.optional(
      v.pipe(
        v.picklist(['FEDERATED', 'LOCAL']),
        v.description(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
      ),
    ),
    federationParameters: v.optional(
      v.pipe(
        v.partial(
          v.object({
            samlMetadataDocument: v.intersect([
              SamlMetadataDocumentSchema,
              v.pipe(
                v.any(),
                v.description('SAML 2.0 Metadata document from identity provider (IdP).'),
              ),
            ]),
            samlMetadataURL: v.intersect([
              UrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
                ),
              ),
            ]),
            applicationCallBackURL: v.intersect([
              UrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
                ),
              ),
            ]),
            federationURN: v.intersect([
              UrnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
                ),
              ),
            ]),
            federationProviderName: v.intersect([
              FederationProviderNameSchema,
              v.pipe(v.any(), v.description('Name of the identity provider (IdP).')),
            ]),
            attributeMap: v.intersect([
              AttributeMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Configuration information when authentication mode is FEDERATED.'),
      ),
    ),
    superuserParameters: v.optional(
      v.pipe(
        v.partial(
          v.object({
            emailAddress: v.intersect([
              EmailIdSchema,
              v.pipe(v.any(), v.description('The email address of the superuser.')),
            ]),
            firstName: v.intersect([
              NameStringSchema,
              v.pipe(v.any(), v.description('The first name of the superuser.')),
            ]),
            lastName: v.intersect([
              NameStringSchema,
              v.pipe(v.any(), v.description('The last name of the superuser.')),
            ]),
          }),
        ),
        v.description('Configuration information for the superuser.'),
      ),
    ),
    dataBundles: v.optional(
      v.pipe(
        v.array(DataBundleArnSchema),
        v.description(
          '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreateEnvironmentResponseSchema,
})

export const getEnvironmentEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9]{1,26}$/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEnvironmentResponseSchema,
})

export const putEnvironmentEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9]{1,26}$/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The name of the environment.'),
      ),
      description: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9. ]{1,1000}$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
        v.description('The description of the environment.'),
      ),
      federationMode: v.pipe(
        v.picklist(['FEDERATED', 'LOCAL']),
        v.description(
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        ),
      ),
      federationParameters: v.pipe(
        v.partial(
          v.object({
            samlMetadataDocument: v.intersect([
              SamlMetadataDocumentSchema,
              v.pipe(
                v.any(),
                v.description('SAML 2.0 Metadata document from identity provider (IdP).'),
              ),
            ]),
            samlMetadataURL: v.intersect([
              UrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
                ),
              ),
            ]),
            applicationCallBackURL: v.intersect([
              UrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
                ),
              ),
            ]),
            federationURN: v.intersect([
              UrnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
                ),
              ),
            ]),
            federationProviderName: v.intersect([
              FederationProviderNameSchema,
              v.pipe(v.any(), v.description('Name of the identity provider (IdP).')),
            ]),
            attributeMap: v.intersect([
              AttributeMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Configuration information when authentication mode is FEDERATED.'),
      ),
    }),
  ),
  response: UpdateEnvironmentResponseSchema,
})

export const deleteEnvironmentEnvironmentIdHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9]{1,26}$/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteEnvironmentResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/),
      v.minCodePoints(20),
      v.maxCodePoints(2048),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/),
      v.minCodePoints(20),
      v.maxCodePoints(2048),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('One or more tags to be assigned to the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/),
      v.minCodePoints(20),
      v.maxCodePoints(2048),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
