import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const environmentHandler = new Hono()
  .get(
    '/environment',
    describeRoute({
      operationId: 'ListEnvironments',
      description: 'A list of all of your FinSpace environments.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListEnvironmentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateEnvironmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$',
            minLength: 1,
            maxLength: 255,
            description: 'The name of the FinSpace environment to be created.',
          }),
          description: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9. ]{1,1000}$',
              minLength: 1,
              maxLength: 1000,
              description: 'The description of the FinSpace environment to be created.',
            }),
          ),
          kmsKeyId: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z-0-9-:\\/]*$',
              minLength: 1,
              maxLength: 1000,
              description: 'The KMS key id to encrypt your data in the FinSpace environment.',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 50,
              description: 'Add tags to your FinSpace environment.',
            }),
          ),
          federationMode: Type.Optional(
            Type.Union([Type.Literal('FEDERATED'), Type.Literal('LOCAL')], {
              description:
                '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
            }),
          ),
          federationParameters: Type.Optional(
            Type.Object(
              {
                samlMetadataDocument: Type.Optional(
                  Type.Intersect([
                    SamlMetadataDocumentSchema,
                    Type.Any({
                      description: 'SAML 2.0 Metadata document from identity provider (IdP).',
                    }),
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
            ),
          ),
          superuserParameters: Type.Optional(
            Type.Object(
              {
                emailAddress: Type.Optional(
                  Type.Intersect([
                    EmailIdSchema,
                    Type.Any({ description: 'The email address of the superuser.' }),
                  ]),
                ),
                firstName: Type.Optional(
                  Type.Intersect([
                    NameStringSchema,
                    Type.Any({ description: 'The first name of the superuser.' }),
                  ]),
                ),
                lastName: Type.Optional(
                  Type.Intersect([
                    NameStringSchema,
                    Type.Any({ description: 'The last name of the superuser.' }),
                  ]),
                ),
              },
              { description: 'Configuration information for the superuser.' },
            ),
          ),
          dataBundles: Type.Optional(
            Type.Array(DataBundleArnSchema, {
              description:
                '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetEnvironmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({
            pattern: '^[a-zA-Z0-9]{1,26}$',
            minLength: 1,
            maxLength: 26,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateEnvironmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({
            pattern: '^[a-zA-Z0-9]{1,26}$',
            minLength: 1,
            maxLength: 26,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$',
              minLength: 1,
              maxLength: 255,
              description: 'The name of the environment.',
            }),
          ),
          description: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9. ]{1,1000}$',
              minLength: 1,
              maxLength: 1000,
              description: 'The description of the environment.',
            }),
          ),
          federationMode: Type.Optional(
            Type.Union([Type.Literal('FEDERATED'), Type.Literal('LOCAL')], {
              description:
                '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
            }),
          ),
          federationParameters: Type.Optional(
            Type.Object(
              {
                samlMetadataDocument: Type.Optional(
                  Type.Intersect([
                    SamlMetadataDocumentSchema,
                    Type.Any({
                      description: 'SAML 2.0 Metadata document from identity provider (IdP).',
                    }),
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
            ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteEnvironmentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Type.String({
            pattern: '^[a-zA-Z0-9]{1,26}$',
            minLength: 1,
            maxLength: 26,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
