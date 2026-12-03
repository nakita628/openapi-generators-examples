import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(DescribeAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
    '/authorizer/:authorizerName',
    describeRoute({
      operationId: 'UpdateAuthorizer',
      description:
        '<p>Updates an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateAuthorizer</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
        authorizerFunctionArn: z
          .string()
          .regex(/[\s\S]*/)
          .max(2048)
          .meta({ description: "The ARN of the authorizer's Lambda function." })
          .exactOptional(),
        tokenKeyName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The key used to extract the token from the HTTP headers. ' })
          .exactOptional(),
        tokenSigningPublicKeys: z
          .record(z.string(), KeyValueSchema)
          .meta({ description: 'The public keys used to verify the token signature.' })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ description: 'The status of the update authorizer request.' })
          .exactOptional(),
        enableCachingForHttp: z
          .boolean()
          .meta({
            description:
              'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreateAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
        authorizerFunctionArn: z
          .string()
          .regex(/[\s\S]*/)
          .max(2048)
          .meta({ description: "The ARN of the authorizer's Lambda function." }),
        tokenKeyName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              'The name of the token key used to extract the token from the HTTP headers.',
          })
          .exactOptional(),
        tokenSigningPublicKeys: z
          .record(z.string(), KeyValueSchema)
          .meta({
            description:
              'The public keys used to verify the digital signature returned by your custom authentication service.',
          })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ description: 'The status of the create authorizer request.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
        signingDisabled: z
          .boolean()
          .meta({
            description:
              'Specifies whether IoT validates the token signature in an authorization request.',
          })
          .exactOptional(),
        enableCachingForHttp: z
          .boolean()
          .meta({
            description:
              '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeleteAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'DeleteConflictException',
          content: { 'application/json': { schema: resolver(DeleteConflictExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
    '/authorizer/:authorizerName/test',
    describeRoute({
      operationId: 'TestInvokeAuthorizer',
      description:
        '<p>Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to test and debug the custom authorization behavior of devices that connect to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TestInvokeAuthorizer</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TestInvokeAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'InvalidResponseException',
          content: { 'application/json': { schema: resolver(InvalidResponseExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
        token: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(6144)
          .meta({ description: 'The token returned by your custom authentication service.' })
          .exactOptional(),
        tokenSignature: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .min(1)
          .max(2560)
          .meta({
            description:
              "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
          })
          .exactOptional(),
        httpContext: z
          .object({
            headers: z
              .intersection(
                HttpHeadersSchema,
                z
                  .any()
                  .meta({
                    description: 'The header keys and values in an HTTP authorization request.',
                  }),
              )
              .exactOptional(),
            queryString: z
              .intersection(
                HttpQueryStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The query string keys and values in an HTTP authorization request.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the HTTP context to use for the test authorizer request.',
          })
          .exactOptional(),
        mqttContext: z
          .object({
            username: z
              .intersection(
                MqttUsernameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>username</code> key in an MQTT authorization request.',
                  }),
              )
              .exactOptional(),
            password: z
              .intersection(
                MqttPasswordSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>password</code> key in an MQTT authorization request.',
                  }),
              )
              .exactOptional(),
            clientId: z
              .intersection(
                MqttClientIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>clientId</code> key in an MQTT authorization request.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the MQTT context to use for the test authorizer request',
          })
          .exactOptional(),
        tlsContext: z
          .object({
            serverName: z
              .intersection(
                ServerNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>serverName</code> key in a TLS authorization request.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the TLS context to use for the test authorizer request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
