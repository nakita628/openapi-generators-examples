import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateAuthorizerResponseSchema,
  KeyValueSchema,
  TagSchema,
  DeleteAuthorizerResponseSchema,
  DeleteConflictExceptionSchema,
  DescribeAuthorizerResponseSchema,
  TestInvokeAuthorizerResponseSchema,
  HttpHeadersSchema,
  HttpQueryStringSchema,
  MqttUsernameSchema,
  MqttPasswordSchema,
  MqttClientIdSchema,
  ServerNameSchema,
  InvalidResponseExceptionSchema,
  UpdateAuthorizerResponseSchema,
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

export const authorizerHandler = new Hono()
  .get(
    '/authorizer/:authorizerName',
    describeRoute({
      operationId: 'DescribeAuthorizer',
      description:
        '<p>Describes an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAuthorizer</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAuthorizerResponseSchema)),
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
          authorizerName: Type.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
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
    '/authorizer/:authorizerName',
    describeRoute({
      operationId: 'UpdateAuthorizer',
      description:
        '<p>Updates an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateAuthorizer</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAuthorizerResponseSchema)),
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
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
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
          authorizerName: Type.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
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
          authorizerFunctionArn: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              maxLength: 2048,
              description: "The ARN of the authorizer's Lambda function.",
            }),
          ),
          tokenKeyName: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z0-9_-]+',
              minLength: 1,
              maxLength: 128,
              description: 'The key used to extract the token from the HTTP headers. ',
            }),
          ),
          tokenSigningPublicKeys: Type.Optional(
            Type.Record(Type.String(), KeyValueSchema, {
              description: 'The public keys used to verify the token signature.',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
              description: 'The status of the update authorizer request.',
            }),
          ),
          enableCachingForHttp: Type.Optional(
            Type.Boolean({
              description:
                'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizer/:authorizerName',
    describeRoute({
      operationId: 'CreateAuthorizer',
      description:
        '<p>Creates an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateAuthorizer</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAuthorizerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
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
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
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
          authorizerName: Type.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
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
          authorizerFunctionArn: Type.String({
            pattern: '[\\s\\S]*',
            maxLength: 2048,
            description: "The ARN of the authorizer's Lambda function.",
          }),
          tokenKeyName: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z0-9_-]+',
              minLength: 1,
              maxLength: 128,
              description:
                'The name of the token key used to extract the token from the HTTP headers.',
            }),
          ),
          tokenSigningPublicKeys: Type.Optional(
            Type.Record(Type.String(), KeyValueSchema, {
              description:
                'The public keys used to verify the digital signature returned by your custom authentication service.',
            }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
              description: 'The status of the create authorizer request.',
            }),
          ),
          tags: Type.Optional(
            Type.Array(TagSchema, {
              description:
                '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            }),
          ),
          signingDisabled: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether IoT validates the token signature in an authorization request.',
            }),
          ),
          enableCachingForHttp: Type.Optional(
            Type.Boolean({
              description:
                '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizer/:authorizerName',
    describeRoute({
      operationId: 'DeleteAuthorizer',
      description:
        '<p>Deletes an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteAuthorizer</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAuthorizerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DeleteConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteConflictExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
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
          authorizerName: Type.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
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
    '/authorizer/:authorizerName/test',
    describeRoute({
      operationId: 'TestInvokeAuthorizer',
      description:
        '<p>Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to test and debug the custom authorization behavior of devices that connect to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TestInvokeAuthorizer</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TestInvokeAuthorizerResponseSchema)),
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
        '486': {
          description: 'InvalidResponseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidResponseExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          authorizerName: Type.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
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
          token: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 1,
              maxLength: 6144,
              description: 'The token returned by your custom authentication service.',
            }),
          ),
          tokenSignature: Type.Optional(
            Type.String({
              pattern: '[A-Za-z0-9+/]+={0,2}',
              minLength: 1,
              maxLength: 2560,
              description:
                "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
            }),
          ),
          httpContext: Type.Optional(
            Type.Object(
              {
                headers: Type.Optional(
                  Type.Intersect([
                    HttpHeadersSchema,
                    Type.Any({
                      description: 'The header keys and values in an HTTP authorization request.',
                    }),
                  ]),
                ),
                queryString: Type.Optional(
                  Type.Intersect([
                    HttpQueryStringSchema,
                    Type.Any({
                      description:
                        'The query string keys and values in an HTTP authorization request.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies the HTTP context to use for the test authorizer request.' },
            ),
          ),
          mqttContext: Type.Optional(
            Type.Object(
              {
                username: Type.Optional(
                  Type.Intersect([
                    MqttUsernameSchema,
                    Type.Any({
                      description:
                        'The value of the <code>username</code> key in an MQTT authorization request.',
                    }),
                  ]),
                ),
                password: Type.Optional(
                  Type.Intersect([
                    MqttPasswordSchema,
                    Type.Any({
                      description:
                        'The value of the <code>password</code> key in an MQTT authorization request.',
                    }),
                  ]),
                ),
                clientId: Type.Optional(
                  Type.Intersect([
                    MqttClientIdSchema,
                    Type.Any({
                      description:
                        'The value of the <code>clientId</code> key in an MQTT authorization request.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies the MQTT context to use for the test authorizer request' },
            ),
          ),
          tlsContext: Type.Optional(
            Type.Object(
              {
                serverName: Type.Optional(
                  Type.Intersect([
                    ServerNameSchema,
                    Type.Any({
                      description:
                        'The value of the <code>serverName</code> key in a TLS authorization request.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies the TLS context to use for the test authorizer request.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
