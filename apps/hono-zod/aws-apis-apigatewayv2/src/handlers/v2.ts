import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BooleanSchema,
  CorsHeaderListSchema,
  CorsMethodListSchema,
  CorsOriginListSchema,
  IntegerWithLengthBetweenMinus1And86400Schema,
  StringWithLengthBetween1And1600Schema,
  StringSchema,
  ListOfStringSchema,
  UriWithLengthBetween1And2048Schema,
  DomainNameConfigurationSchema,
  StringWithLengthBetween1And64Schema,
  StringWithLengthBetween1And512Schema,
  StringWithLengthBetween0And32KSchema,
  IntegrationParametersSchema,
  StringWithLengthBetween1And128Schema,
  ParameterConstraintsSchema,
  ArnSchema,
  StringWithLengthBetween1And1024Schema,
  LoggingLevelSchema,
  IntegerSchema,
  DoubleSchema,
  RouteSettingsSchema,
  StringWithLengthBetween0And2048Schema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/apis',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis',
    sValidator(
      'query',
      z.object({
        basepath: z.string().exactOptional(),
        failOnWarnings: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        body: z
          .string()
          .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        apiKeySelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        corsConfiguration: z
          .object({
            AllowCredentials: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowMethods: z
              .intersection(
                CorsMethodListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowOrigins: z
              .intersection(
                CorsOriginListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            ExposeHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            MaxAge: z
              .intersection(
                IntegerWithLengthBetweenMinus1And86400Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        disableSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        disableExecuteApiEndpoint: z
          .boolean()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
        protocolType: z
          .enum(['WEBSOCKET', 'HTTP'])
          .meta({ description: 'Represents a protocol type.' }),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        routeSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/domainnames/:domainName/apimappings',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        apiId: z.string().meta({ description: 'The identifier.' }),
        apiMappingKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        stage: z.string().meta({ description: 'A string with a length between [1-128].' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/authorizers',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        authorizerCredentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        authorizerPayloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        authorizerResultTtlInSeconds: z
          .int()
          .min(0)
          .max(3600)
          .meta({ description: 'An integer with a value between [0-3600].' })
          .exactOptional(),
        authorizerType: z
          .enum(['REQUEST', 'JWT'])
          .meta({
            description:
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          }),
        authorizerUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        enableSimpleResponses: z
          .boolean()
          .meta({
            description:
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          })
          .exactOptional(),
        identitySource: z
          .array(StringSchema)
          .meta({
            description:
              'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          }),
        identityValidationExpression: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        jwtConfiguration: z
          .object({
            Audience: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            Issuer: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/deployments',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/deployments',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        stageName: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/domainnames',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        domainName: z.string().meta({ description: 'A string with a length between [1-512].' }),
        domainNameConfigurations: z
          .array(DomainNameConfigurationSchema)
          .meta({ description: 'The domain name configurations.' })
          .exactOptional(),
        mutualTlsAuthentication: z
          .object({
            TruststoreUri: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                  }),
              )
              .exactOptional(),
            TruststoreVersion: z
              .intersection(
                StringWithLengthBetween1And64Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The mutual TLS authentication configuration for a custom domain name.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/integrations',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        connectionId: z
          .string()
          .meta({ description: 'A string with a length between [1-1024].' })
          .exactOptional(),
        connectionType: z
          .enum(['INTERNET', 'VPC_LINK'])
          .meta({ description: 'Represents a connection type.' })
          .exactOptional(),
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        integrationMethod: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        integrationSubtype: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        integrationType: z
          .enum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
          .meta({ description: 'Represents an API method integration type.' }),
        integrationUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        passthroughBehavior: z
          .enum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'])
          .meta({
            description:
              'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        payloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        requestTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), IntegrationParametersSchema)
          .meta({
            description:
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        timeoutInMillis: z
          .int()
          .min(50)
          .max(30000)
          .meta({ description: 'An integer with a value between [50-30000].' })
          .exactOptional(),
        tlsConfig: z
          .object({
            ServerNameToVerify: z
              .intersection(
                StringWithLengthBetween1And512Schema,
                z
                  .any()
                  .meta({
                    description:
                      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    sValidator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    sValidator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        integrationResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
        responseParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        responseTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/models',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        contentType: z
          .string()
          .meta({ description: 'A string with a length between [1-256].' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
        schema: z.string().meta({ description: 'A string with a length between [0-32768].' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/routes',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        apiKeyRequired: z
          .boolean()
          .meta({
            description:
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        authorizationScopes: z
          .array(StringWithLengthBetween1And64Schema)
          .meta({
            description:
              'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          })
          .exactOptional(),
        authorizationType: z
          .enum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'])
          .meta({
            description:
              'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          })
          .exactOptional(),
        authorizerId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        operationName: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
        routeResponseSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    sValidator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    sValidator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        responseModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/stages',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/apis/:apiId/stages',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        accessLogSettings: z
          .object({
            DestinationArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the CloudWatch Logs log group to receive access logs.',
                  }),
              )
              .exactOptional(),
            Format: z
              .intersection(
                StringWithLengthBetween1And1024Schema,
                z
                  .any()
                  .meta({
                    description:
                      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings for logging access in a stage.' })
          .exactOptional(),
        autoDeploy: z
          .boolean()
          .meta({
            description:
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          })
          .exactOptional(),
        clientCertificateId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        defaultRouteSettings: z
          .object({
            DataTraceEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            DetailedMetricsEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether detailed metrics are enabled.' }),
              )
              .exactOptional(),
            LoggingLevel: z
              .intersection(
                LoggingLevelSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            ThrottlingBurstLimit: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'Specifies the throttling burst limit.' }),
              )
              .exactOptional(),
            ThrottlingRateLimit: z
              .intersection(
                DoubleSchema,
                z.any().meta({ description: 'Specifies the throttling rate limit.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents a collection of route settings.' })
          .exactOptional(),
        deploymentId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        routeSettings: z
          .record(z.string(), RouteSettingsSchema)
          .meta({ description: 'The route settings map.' })
          .exactOptional(),
        stageName: z.string().meta({ description: 'A string with a length between [1-128].' }),
        stageVariables: z
          .record(z.string(), StringWithLengthBetween0And2048Schema)
          .meta({ description: 'The stage variable map.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    '/v2/vpclinks',
    sValidator(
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
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
        securityGroupIds: z
          .array(StringSchema)
          .meta({ description: 'A list of security group IDs for the VPC link.' })
          .exactOptional(),
        subnetIds: z
          .array(StringSchema)
          .meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/accesslogsettings',
    sValidator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    sValidator(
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
  .get(
    '/v2/apis/:apiId',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    '/v2/apis/:apiId',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'query',
      z.object({
        basepath: z.string().exactOptional(),
        failOnWarnings: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        body: z
          .string()
          .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        apiKeySelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        corsConfiguration: z
          .object({
            AllowCredentials: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowMethods: z
              .intersection(
                CorsMethodListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowOrigins: z
              .intersection(
                CorsOriginListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            ExposeHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            MaxAge: z
              .intersection(
                IntegerWithLengthBetweenMinus1And86400Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        disableSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        disableExecuteApiEndpoint: z
          .boolean()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        routeSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', z.object({ apiMappingId: z.string(), domainName: z.string() })),
    sValidator(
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
  .delete(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', z.object({ apiMappingId: z.string(), domainName: z.string() })),
    sValidator(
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
  .patch(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', z.object({ apiMappingId: z.string(), domainName: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        apiId: z.string().meta({ description: 'The identifier.' }),
        apiMappingKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        stage: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', z.object({ apiId: z.string(), authorizerId: z.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', z.object({ apiId: z.string(), authorizerId: z.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', z.object({ apiId: z.string(), authorizerId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        authorizerCredentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        authorizerPayloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        authorizerResultTtlInSeconds: z
          .int()
          .min(0)
          .max(3600)
          .meta({ description: 'An integer with a value between [0-3600].' })
          .exactOptional(),
        authorizerType: z
          .enum(['REQUEST', 'JWT'])
          .meta({
            description:
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          })
          .exactOptional(),
        authorizerUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        enableSimpleResponses: z
          .boolean()
          .meta({
            description:
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          })
          .exactOptional(),
        identitySource: z
          .array(StringSchema)
          .meta({
            description:
              'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          })
          .exactOptional(),
        identityValidationExpression: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        jwtConfiguration: z
          .object({
            Audience: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            Issuer: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/cors',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', z.object({ apiId: z.string(), deploymentId: z.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', z.object({ apiId: z.string(), deploymentId: z.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', z.object({ apiId: z.string(), deploymentId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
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
  .delete(
    '/v2/domainnames/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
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
  .patch(
    '/v2/domainnames/:domainName',
    sValidator('param', z.object({ domainName: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        domainNameConfigurations: z
          .array(DomainNameConfigurationSchema)
          .meta({ description: 'The domain name configurations.' })
          .exactOptional(),
        mutualTlsAuthentication: z
          .object({
            TruststoreUri: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                  }),
              )
              .exactOptional(),
            TruststoreVersion: z
              .intersection(
                StringWithLengthBetween1And64Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The mutual TLS authentication configuration for a custom domain name.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        connectionId: z
          .string()
          .meta({ description: 'A string with a length between [1-1024].' })
          .exactOptional(),
        connectionType: z
          .enum(['INTERNET', 'VPC_LINK'])
          .meta({ description: 'Represents a connection type.' })
          .exactOptional(),
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        integrationMethod: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        integrationSubtype: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        integrationType: z
          .enum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
          .meta({ description: 'Represents an API method integration type.' })
          .exactOptional(),
        integrationUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        passthroughBehavior: z
          .enum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'])
          .meta({
            description:
              'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        payloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        requestTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), IntegrationParametersSchema)
          .meta({
            description:
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        timeoutInMillis: z
          .int()
          .min(50)
          .max(30000)
          .meta({ description: 'An integer with a value between [50-30000].' })
          .exactOptional(),
        tlsConfig: z
          .object({
            ServerNameToVerify: z
              .intersection(
                StringWithLengthBetween1And512Schema,
                z
                  .any()
                  .meta({
                    description:
                      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    ),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    ),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        integrationResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        responseTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        contentType: z
          .string()
          .meta({ description: 'A string with a length between [1-256].' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        schema: z
          .string()
          .meta({ description: 'A string with a length between [0-32768].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        apiKeyRequired: z
          .boolean()
          .meta({
            description:
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        authorizationScopes: z
          .array(StringWithLengthBetween1And64Schema)
          .meta({
            description:
              'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          })
          .exactOptional(),
        authorizationType: z
          .enum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'])
          .meta({
            description:
              'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          })
          .exactOptional(),
        authorizerId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        operationName: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        routeResponseSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/requestparameters/:requestParameterKey',
    sValidator(
      'param',
      z.object({ apiId: z.string(), requestParameterKey: z.string(), routeId: z.string() }),
    ),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
    ),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
    ),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        responseModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/routesettings/:routeKey',
    sValidator(
      'param',
      z.object({ apiId: z.string(), routeKey: z.string(), stageName: z.string() }),
    ),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        accessLogSettings: z
          .object({
            DestinationArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the CloudWatch Logs log group to receive access logs.',
                  }),
              )
              .exactOptional(),
            Format: z
              .intersection(
                StringWithLengthBetween1And1024Schema,
                z
                  .any()
                  .meta({
                    description:
                      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings for logging access in a stage.' })
          .exactOptional(),
        autoDeploy: z
          .boolean()
          .meta({
            description:
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          })
          .exactOptional(),
        clientCertificateId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        defaultRouteSettings: z
          .object({
            DataTraceEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            DetailedMetricsEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether detailed metrics are enabled.' }),
              )
              .exactOptional(),
            LoggingLevel: z
              .intersection(
                LoggingLevelSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            ThrottlingBurstLimit: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'Specifies the throttling burst limit.' }),
              )
              .exactOptional(),
            ThrottlingRateLimit: z
              .intersection(
                DoubleSchema,
                z.any().meta({ description: 'Specifies the throttling rate limit.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents a collection of route settings.' })
          .exactOptional(),
        deploymentId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        routeSettings: z
          .record(z.string(), RouteSettingsSchema)
          .meta({ description: 'The route settings map.' })
          .exactOptional(),
        stageVariables: z
          .record(z.string(), StringWithLengthBetween0And2048Schema)
          .meta({ description: 'The stage variable map.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', z.object({ vpcLinkId: z.string() })),
    sValidator(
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
  .delete(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', z.object({ vpcLinkId: z.string() })),
    sValidator(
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
  .patch(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', z.object({ vpcLinkId: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/exports/:specification#outputType',
    sValidator('param', z.object({ apiId: z.string(), specification: z.string() })),
    sValidator(
      'query',
      z.object({
        exportVersion: z.string().exactOptional(),
        includeExtensions: z.stringbool().exactOptional(),
        outputType: z.string(),
        stageName: z.string().exactOptional(),
      }),
    ),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/stages/:stageName/cache/authorizers',
    sValidator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/models/:modelId/template',
    sValidator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    sValidator(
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
  .get(
    '/v2/tags/:resource-arn',
    sValidator('param', z.object({ 'resource-arn': z.string() })),
    sValidator(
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
    '/v2/tags/:resource-arn',
    sValidator('param', z.object({ 'resource-arn': z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/tags/:resource-arn#tagKeys',
    sValidator('param', z.object({ 'resource-arn': z.string() })),
    sValidator(
      'query',
      z.object({
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
    sValidator(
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
