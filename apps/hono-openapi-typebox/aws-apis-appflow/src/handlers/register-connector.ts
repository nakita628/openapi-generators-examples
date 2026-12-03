import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
  RegisterConnectorResponseSchema,
  LambdaConnectorProvisioningConfigSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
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

export const registerConnectorHandler = new Hono().post(
  '/register-connector',
  describeRoute({
    operationId: 'RegisterConnector',
    description:
      'Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RegisterConnectorResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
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
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '486': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ConnectorServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConnectorServerExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConnectorAuthenticationExceptionSchema)),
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
        connectorLabel: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9][\\w!@#.-]+',
            maxLength: 256,
            description:
              ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
          }),
        ),
        description: Type.Optional(
          Type.String({
            pattern: '[\\s\\w/!@#+=.-]*',
            maxLength: 1024,
            description: "A description about the connector that's being registered.",
          }),
        ),
        connectorProvisioningType: Type.Optional(
          Type.Literal('LAMBDA', {
            description: 'The type of provisioning that the connector supports, such as Lambda.',
          }),
        ),
        connectorProvisioningConfig: Type.Optional(
          Type.Object(
            {
              lambda: Type.Optional(
                Type.Intersect([
                  LambdaConnectorProvisioningConfigSchema,
                  Type.Any({
                    description:
                      'Contains information about the configuration of the lambda which is being registered as the connector.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains information about the configuration of the connector being registered.',
            },
          ),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '[ -~]+',
            minLength: 1,
            maxLength: 256,
            description:
              "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
