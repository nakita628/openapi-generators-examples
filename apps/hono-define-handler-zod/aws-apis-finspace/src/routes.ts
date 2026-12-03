import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{1,26}$/)
  .min(1)
  .max(26)

export type IdType = z.infer<typeof IdTypeSchema>

export const EnvironmentArnSchema = z
  .string()
  .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
  .min(20)
  .max(2048)

export type EnvironmentArn = z.infer<typeof EnvironmentArnSchema>

export const UrlSchema = z
  .string()
  .regex(/^https?:\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#\/%=~_|]/)
  .min(1)
  .max(1000)

export type Url = z.infer<typeof UrlSchema>

export const CreateEnvironmentResponseSchema = z.object({
  environmentId: z
    .intersection(
      IdTypeSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for FinSpace environment that you created.' }),
    )
    .exactOptional(),
  environmentArn: z
    .intersection(
      EnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the FinSpace environment that you created.',
        }),
    )
    .exactOptional(),
  environmentUrl: z
    .intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The sign-in url for the web application of the FinSpace environment you created.',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentResponse = z.infer<typeof CreateEnvironmentResponseSchema>

export const TagValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+-=._:@ ]+$/)
  .min(1)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const SamlMetadataDocumentSchema = z.string().regex(/.*/).min(1000).max(10000000)

export type SamlMetadataDocument = z.infer<typeof SamlMetadataDocumentSchema>

export const UrnSchema = z
  .string()
  .regex(/^[A-Za-z0-9._\-:\/#\+]+$/)
  .min(1)
  .max(255)

export type Urn = z.infer<typeof UrnSchema>

export const FederationProviderNameSchema = z
  .string()
  .regex(/[^_\p{Z}][\p{L}\p{M}\p{S}\p{N}\p{P}][^_\p{Z}]+/u)
  .min(1)
  .max(32)

export type FederationProviderName = z.infer<typeof FederationProviderNameSchema>

export const AttributeMapSchema = z.record(z.string(), UrlSchema)

export type AttributeMap = z.infer<typeof AttributeMapSchema>

export const EmailIdSchema = z
  .string()
  .regex(/[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+/)
  .min(1)
  .max(128)

export type EmailId = z.infer<typeof EmailIdSchema>

export const NameStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{1,50}$/)
  .min(1)
  .max(50)

export type NameString = z.infer<typeof NameStringSchema>

export const DataBundleArnSchema = z
  .string()
  .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d*:data-bundle\/[0-9A-Za-z_-]{1,128}$/)
  .min(20)
  .max(2048)
  .meta({ description: 'The Amazon Resource Name (ARN) of the data bundle.' })

export type DataBundleArn = z.infer<typeof DataBundleArnSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DeleteEnvironmentResponseSchema = z.object({})

export type DeleteEnvironmentResponse = z.infer<typeof DeleteEnvironmentResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
  .min(1)
  .max(255)

export type EnvironmentName = z.infer<typeof EnvironmentNameSchema>

export const EnvironmentStatusSchema = z.enum([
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

export type EnvironmentStatus = z.infer<typeof EnvironmentStatusSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9. ]{1,1000}$/)
  .min(1)
  .max(1000)

export type Description = z.infer<typeof DescriptionSchema>

export const SmsDomainUrlSchema = z
  .string()
  .regex(/^[a-zA-Z-0-9-:\/.]*$/)
  .min(1)
  .max(1000)

export type SmsDomainUrl = z.infer<typeof SmsDomainUrlSchema>

export const KmsKeyIdSchema = z
  .string()
  .regex(/^[a-zA-Z-0-9-:\/]*$/)
  .min(1)
  .max(1000)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const FederationModeSchema = z.enum(['FEDERATED', 'LOCAL'])

export type FederationMode = z.infer<typeof FederationModeSchema>

export const FederationParametersSchema = z
  .object({
    samlMetadataDocument: z
      .intersection(
        SamlMetadataDocumentSchema,
        z.any().meta({ description: 'SAML 2.0 Metadata document from identity provider (IdP).' }),
      )
      .exactOptional(),
    samlMetadataURL: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
          }),
      )
      .exactOptional(),
    applicationCallBackURL: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
          }),
      )
      .exactOptional(),
    federationURN: z
      .intersection(
        UrnSchema,
        z
          .any()
          .meta({
            description:
              'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
          }),
      )
      .exactOptional(),
    federationProviderName: z
      .intersection(
        FederationProviderNameSchema,
        z.any().meta({ description: 'Name of the identity provider (IdP).' }),
      )
      .exactOptional(),
    attributeMap: z
      .intersection(
        AttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration information when authentication mode is FEDERATED.' })

export type FederationParameters = z.infer<typeof FederationParametersSchema>

export const EnvironmentSchema = z
  .object({
    name: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of the FinSpace environment.' }),
      )
      .exactOptional(),
    environmentId: z
      .intersection(
        IdTypeSchema,
        z.any().meta({ description: 'The identifier of the FinSpace environment.' }),
      )
      .exactOptional(),
    awsAccountId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description: 'The ID of the AWS account in which the FinSpace environment is created.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        EnvironmentStatusSchema,
        z
          .any()
          .meta({ description: 'The current status of creation of the FinSpace environment.' }),
      )
      .exactOptional(),
    environmentUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description: 'The sign-in url for the web application of your FinSpace environment.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the FinSpace environment.' }),
      )
      .exactOptional(),
    environmentArn: z
      .intersection(
        EnvironmentArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of your FinSpace environment.' }),
      )
      .exactOptional(),
    sageMakerStudioDomainUrl: z
      .intersection(
        SmsDomainUrlSchema,
        z
          .any()
          .meta({
            description:
              'The url of the integrated FinSpace notebook environment in your web application.',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({ description: 'The KMS key id used to encrypt in the FinSpace environment.' }),
      )
      .exactOptional(),
    dedicatedServiceAccountId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The AWS account ID of the dedicated service account associated with your FinSpace environment.',
          }),
      )
      .exactOptional(),
    federationMode: z
      .intersection(
        FederationModeSchema,
        z.any().meta({ description: 'The authentication mode for the environment.' }),
      )
      .exactOptional(),
    federationParameters: z
      .intersection(
        FederationParametersSchema,
        z
          .any()
          .meta({
            description: 'Configuration information when authentication mode is FEDERATED.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an FinSpace environment.' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const GetEnvironmentResponseSchema = z.object({
  environment: z
    .intersection(
      EnvironmentSchema,
      z.any().meta({ description: 'The name of the FinSpace environment.' }),
    )
    .exactOptional(),
})

export type GetEnvironmentResponse = z.infer<typeof GetEnvironmentResponseSchema>

export const EnvironmentListSchema = z.array(EnvironmentSchema)

export type EnvironmentList = z.infer<typeof EnvironmentListSchema>

export const PaginationTokenSchema = z.string().regex(/.*/).min(1).max(1000)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListEnvironmentsResponseSchema = z.object({
  environments: z
    .intersection(
      EnvironmentListSchema,
      z.any().meta({ description: 'A list of all of your FinSpace environments.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentsResponse = z.infer<typeof ListEnvironmentsResponseSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'A list of all tags for a resource.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateEnvironmentResponseSchema = z.object({
  environment: z
    .intersection(
      EnvironmentSchema,
      z.any().meta({ description: 'Returns the FinSpace environment object.' }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentResponse = z.infer<typeof UpdateEnvironmentResponseSchema>

export const SuperuserParametersSchema = z
  .object({
    emailAddress: z.intersection(
      EmailIdSchema,
      z.any().meta({ description: 'The email address of the superuser.' }),
    ),
    firstName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The first name of the superuser.' }),
    ),
    lastName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The last name of the superuser.' }),
    ),
  })
  .meta({ description: 'Configuration information for the superuser.' })

export type SuperuserParameters = z.infer<typeof SuperuserParametersSchema>

export const DataBundleArnsSchema = z.array(DataBundleArnSchema)

export type DataBundleArns = z.infer<typeof DataBundleArnsSchema>

export const CreateEnvironmentRequestSchema = z.object({
  name: z.intersection(
    EnvironmentNameSchema,
    z.any().meta({ description: 'The name of the FinSpace environment to be created.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the FinSpace environment to be created.' }),
    )
    .exactOptional(),
  kmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({ description: 'The KMS key id to encrypt your data in the FinSpace environment.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'Add tags to your FinSpace environment.' }),
    )
    .exactOptional(),
  federationMode: z
    .intersection(
      FederationModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  federationParameters: z
    .intersection(
      FederationParametersSchema,
      z
        .any()
        .meta({ description: 'Configuration information when authentication mode is FEDERATED.' }),
    )
    .exactOptional(),
  superuserParameters: z
    .intersection(
      SuperuserParametersSchema,
      z.any().meta({ description: 'Configuration information for the superuser.' }),
    )
    .exactOptional(),
  dataBundles: z
    .intersection(
      DataBundleArnsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentRequest = z.infer<typeof CreateEnvironmentRequestSchema>

export const DeleteEnvironmentRequestSchema = z.object({})

export type DeleteEnvironmentRequest = z.infer<typeof DeleteEnvironmentRequestSchema>

export const FederationAttributeKeySchema = z.string().regex(/.*/).min(1).max(32)

export type FederationAttributeKey = z.infer<typeof FederationAttributeKeySchema>

export const GetEnvironmentRequestSchema = z.object({})

export type GetEnvironmentRequest = z.infer<typeof GetEnvironmentRequestSchema>

export const ResultLimitSchema = z.int().min(0).max(100)

export type ResultLimit = z.infer<typeof ResultLimitSchema>

export const ListEnvironmentsRequestSchema = z.object({})

export type ListEnvironmentsRequest = z.infer<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'One or more tags to be assigned to the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentRequestSchema = z.object({
  name: z
    .intersection(
      EnvironmentNameSchema,
      z.any().meta({ description: 'The name of the environment.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the environment.' }),
    )
    .exactOptional(),
  federationMode: z
    .intersection(
      FederationModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  federationParameters: FederationParametersSchema.exactOptional(),
})

export type UpdateEnvironmentRequest = z.infer<typeof UpdateEnvironmentRequestSchema>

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

export const getEnvironmentHandler = defineHandler({
  query: z.object({
    nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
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
  response: ListEnvironmentsResponseSchema,
})

export const postEnvironmentHandler = defineHandler({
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
    name: z
      .string()
      .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the FinSpace environment to be created.' }),
    description: z
      .string()
      .regex(/^[a-zA-Z0-9. ]{1,1000}$/)
      .min(1)
      .max(1000)
      .meta({ description: 'The description of the FinSpace environment to be created.' })
      .exactOptional(),
    kmsKeyId: z
      .string()
      .regex(/^[a-zA-Z-0-9-:\/]*$/)
      .min(1)
      .max(1000)
      .meta({ description: 'The KMS key id to encrypt your data in the FinSpace environment.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'Add tags to your FinSpace environment.' })
      .exactOptional(),
    federationMode: z
      .enum(['FEDERATED', 'LOCAL'])
      .meta({
        description:
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
      })
      .exactOptional(),
    federationParameters: z
      .object({
        samlMetadataDocument: z
          .intersection(
            SamlMetadataDocumentSchema,
            z
              .any()
              .meta({ description: 'SAML 2.0 Metadata document from identity provider (IdP).' }),
          )
          .exactOptional(),
        samlMetadataURL: z
          .intersection(
            UrlSchema,
            z
              .any()
              .meta({
                description:
                  'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
              }),
          )
          .exactOptional(),
        applicationCallBackURL: z
          .intersection(
            UrlSchema,
            z
              .any()
              .meta({
                description:
                  'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
              }),
          )
          .exactOptional(),
        federationURN: z
          .intersection(
            UrnSchema,
            z
              .any()
              .meta({
                description:
                  'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
              }),
          )
          .exactOptional(),
        federationProviderName: z
          .intersection(
            FederationProviderNameSchema,
            z.any().meta({ description: 'Name of the identity provider (IdP).' }),
          )
          .exactOptional(),
        attributeMap: z
          .intersection(
            AttributeMapSchema,
            z
              .any()
              .meta({
                description:
                  'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration information when authentication mode is FEDERATED.' })
      .exactOptional(),
    superuserParameters: z
      .object({
        emailAddress: z
          .intersection(
            EmailIdSchema,
            z.any().meta({ description: 'The email address of the superuser.' }),
          )
          .exactOptional(),
        firstName: z
          .intersection(
            NameStringSchema,
            z.any().meta({ description: 'The first name of the superuser.' }),
          )
          .exactOptional(),
        lastName: z
          .intersection(
            NameStringSchema,
            z.any().meta({ description: 'The last name of the superuser.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration information for the superuser.' })
      .exactOptional(),
    dataBundles: z
      .array(DataBundleArnSchema)
      .meta({
        description:
          '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: CreateEnvironmentResponseSchema,
})

export const getEnvironmentEnvironmentIdHandler = defineHandler({
  param: z.object({
    environmentId: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,26}$/)
      .min(1)
      .max(26),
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
  response: GetEnvironmentResponseSchema,
})

export const putEnvironmentEnvironmentIdHandler = defineHandler({
  param: z.object({
    environmentId: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,26}$/)
      .min(1)
      .max(26),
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
    name: z
      .string()
      .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the environment.' })
      .exactOptional(),
    description: z
      .string()
      .regex(/^[a-zA-Z0-9. ]{1,1000}$/)
      .min(1)
      .max(1000)
      .meta({ description: 'The description of the environment.' })
      .exactOptional(),
    federationMode: z
      .enum(['FEDERATED', 'LOCAL'])
      .meta({
        description:
          '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
      })
      .exactOptional(),
    federationParameters: z
      .object({
        samlMetadataDocument: z
          .intersection(
            SamlMetadataDocumentSchema,
            z
              .any()
              .meta({ description: 'SAML 2.0 Metadata document from identity provider (IdP).' }),
          )
          .exactOptional(),
        samlMetadataURL: z
          .intersection(
            UrlSchema,
            z
              .any()
              .meta({
                description:
                  'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
              }),
          )
          .exactOptional(),
        applicationCallBackURL: z
          .intersection(
            UrlSchema,
            z
              .any()
              .meta({
                description:
                  'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
              }),
          )
          .exactOptional(),
        federationURN: z
          .intersection(
            UrnSchema,
            z
              .any()
              .meta({
                description:
                  'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
              }),
          )
          .exactOptional(),
        federationProviderName: z
          .intersection(
            FederationProviderNameSchema,
            z.any().meta({ description: 'Name of the identity provider (IdP).' }),
          )
          .exactOptional(),
        attributeMap: z
          .intersection(
            AttributeMapSchema,
            z
              .any()
              .meta({
                description:
                  'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration information when authentication mode is FEDERATED.' })
      .exactOptional(),
  }),
  response: UpdateEnvironmentResponseSchema,
})

export const deleteEnvironmentEnvironmentIdHandler = defineHandler({
  param: z.object({
    environmentId: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,26}$/)
      .min(1)
      .max(26),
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
  response: DeleteEnvironmentResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
      .min(20)
      .max(2048),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
      .min(20)
      .max(2048),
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
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'One or more tags to be assigned to the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
      .min(20)
      .max(2048),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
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
  response: UntagResourceResponseSchema,
})
