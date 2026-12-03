import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  RoleArnSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagSchema,
  CertificateValidationExceptionSchema,
  DeleteCACertificateResponseSchema,
  CertificateStateExceptionSchema,
  DescribeCACertificateResponseSchema,
  RegisterCACertificateResponseSchema,
  TemplateBodySchema,
  TemplateNameSchema,
  RegistrationCodeValidationExceptionSchema,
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

export const cacertificateHandler = new Hono()
  .get(
    '/cacertificate/:caCertificateId',
    describeRoute({
      operationId: 'DescribeCACertificate',
      description:
        '<p>Describes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCACertificate</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeCACertificateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          caCertificateId: Type.String({
            pattern: '(0x)?[a-fA-F0-9]+',
            minLength: 64,
            maxLength: 64,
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
    '/cacertificate/:caCertificateId',
    describeRoute({
      operationId: 'UpdateCACertificate',
      description:
        '<p>Updates a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCACertificate</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          caCertificateId: Type.String({
            pattern: '(0x)?[a-fA-F0-9]+',
            minLength: 64,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          newStatus: Type.Optional(Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')])),
          newAutoRegistrationStatus: Type.Optional(
            Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')]),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          registrationConfig: Type.Optional(
            Type.Object(
              {
                templateBody: Type.Optional(
                  Type.Intersect([
                    TemplateBodySchema,
                    Type.Any({ description: 'The template body.' }),
                  ]),
                ),
                roleArn: Type.Optional(
                  Type.Intersect([
                    RoleArnSchema,
                    Type.Any({ description: 'The ARN of the role.' }),
                  ]),
                ),
                templateName: Type.Optional(
                  Type.Intersect([
                    TemplateNameSchema,
                    Type.Any({ description: 'The name of the provisioning template.' }),
                  ]),
                ),
              },
              { description: 'The registration configuration.' },
            ),
          ),
          removeAutoRegistration: Type.Optional(
            Type.Boolean({ description: 'If true, removes auto registration.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cacertificate/:caCertificateId',
    describeRoute({
      operationId: 'DeleteCACertificate',
      description:
        '<p>Deletes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCACertificate</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteCACertificateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'CertificateStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CertificateStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          caCertificateId: Type.String({
            pattern: '(0x)?[a-fA-F0-9]+',
            minLength: 64,
            maxLength: 64,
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
  .post(
    '/cacertificate',
    describeRoute({
      operationId: 'RegisterCACertificate',
      description:
        '<p>Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number of CA certificates you can register in your Amazon Web Services account. You can register up to 10 CA certificates with the same <code>CA subject field</code> per Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterCACertificate</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterCACertificateResponseSchema)),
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
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'RegistrationCodeValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegistrationCodeValidationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'CertificateValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CertificateValidationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          setAsActive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allowAutoRegistration: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          caCertificate: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 1,
            maxLength: 65536,
            description: 'The PEM of a certificate.',
          }),
          verificationCertificate: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 1,
              maxLength: 65536,
              description: 'The PEM of a certificate.',
            }),
          ),
          registrationConfig: Type.Optional(
            Type.Object(
              {
                templateBody: Type.Optional(
                  Type.Intersect([
                    TemplateBodySchema,
                    Type.Any({ description: 'The template body.' }),
                  ]),
                ),
                roleArn: Type.Optional(
                  Type.Intersect([
                    RoleArnSchema,
                    Type.Any({ description: 'The ARN of the role.' }),
                  ]),
                ),
                templateName: Type.Optional(
                  Type.Intersect([
                    TemplateNameSchema,
                    Type.Any({ description: 'The name of the provisioning template.' }),
                  ]),
                ),
              },
              { description: 'The registration configuration.' },
            ),
          ),
          tags: Type.Optional(
            Type.Array(TagSchema, {
              description:
                '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            }),
          ),
          certificateMode: Type.Optional(
            Type.Union([Type.Literal('DEFAULT'), Type.Literal('SNI_ONLY')], {
              description:
                'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
