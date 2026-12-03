import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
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
    ),
    validator(
      'header',
      v.partial(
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
      v.partial(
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
    ),
    validator(
      'json',
      v.object({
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]{1,26}$/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]{1,26}$/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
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
    ),
    validator(
      'json',
      v.partial(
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]{1,26}$/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
