import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateEnvironmentResponseSchema,
  TagValueSchema,
  SamlMetadataDocumentSchema,
  UrlSchema,
  UrnSchema,
  FederationProviderNameSchema,
  AttributeMapSchema,
  EmailIdSchema,
  NameStringSchema,
  DataBundleArnSchema,
  InternalServerExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  LimitExceededExceptionSchema,
  DeleteEnvironmentResponseSchema,
  ResourceNotFoundExceptionSchema,
  GetEnvironmentResponseSchema,
  ListEnvironmentsResponseSchema,
  UpdateEnvironmentResponseSchema,
} from '../components'

export const environmentHandler = new Hono()
  .get(
    '/environment',
    describeRoute({
      operationId: 'ListEnvironments',
      description: 'A list of all of your FinSpace environments.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListEnvironmentsResponseSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environment',
    describeRoute({
      operationId: 'CreateEnvironment',
      description: 'Create a new FinSpace environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateEnvironmentResponseSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
                  .meta({
                    description: 'SAML 2.0 Metadata document from identity provider (IdP).',
                  }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environment/:environmentId',
    describeRoute({
      operationId: 'GetEnvironment',
      description: 'Returns the FinSpace environment object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetEnvironmentResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        environmentId: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,26}$/)
          .min(1)
          .max(26),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environment/:environmentId',
    describeRoute({
      operationId: 'UpdateEnvironment',
      description: 'Update your FinSpace environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateEnvironmentResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        environmentId: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,26}$/)
          .min(1)
          .max(26),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
                  .meta({
                    description: 'SAML 2.0 Metadata document from identity provider (IdP).',
                  }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environment/:environmentId',
    describeRoute({
      operationId: 'DeleteEnvironment',
      description: 'Delete an FinSpace environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteEnvironmentResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        environmentId: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,26}$/)
          .min(1)
          .max(26),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
