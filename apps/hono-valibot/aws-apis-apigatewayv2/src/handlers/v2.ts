import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis',
    sValidator(
      'query',
      v.partial(
        v.object({
          basepath: v.string(),
          failOnWarnings: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        body: v.pipe(
          v.string(),
          v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        apiKeySelectionExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        ),
        corsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AllowCredentials: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                AllowHeaders: v.intersect([
                  CorsHeaderListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                AllowMethods: v.intersect([
                  CorsMethodListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                AllowOrigins: v.intersect([
                  CorsOriginListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                ExposeHeaders: v.intersect([
                  CorsHeaderListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                MaxAge: v.intersect([
                  IntegerWithLengthBetweenMinus1And86400Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
            ),
          ),
        ),
        credentialsArn: v.optional(
          v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
        ),
        disableSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
            ),
          ),
        ),
        disableExecuteApiEndpoint: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        protocolType: v.pipe(
          v.picklist(['WEBSOCKET', 'HTTP']),
          v.description('Represents a protocol type.'),
        ),
        routeKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            ),
          ),
        ),
        routeSelectionExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And1600Schema),
            v.description('Represents a collection of tags associated with the resource.'),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representation of a URI with a length between [1-2048].'),
          ),
        ),
        version: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-64].')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/domainnames/:domainName/apimappings',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        apiId: v.pipe(v.string(), v.description('The identifier.')),
        apiMappingKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            ),
          ),
        ),
        stage: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/authorizers',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        authorizerCredentialsArn: v.optional(
          v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
        ),
        authorizerPayloadFormatVersion: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-64].')),
        ),
        authorizerResultTtlInSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
            v.description('An integer with a value between [0-3600].'),
          ),
        ),
        authorizerType: v.pipe(
          v.picklist(['REQUEST', 'JWT']),
          v.description(
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          ),
        ),
        authorizerUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representation of a URI with a length between [1-2048].'),
          ),
        ),
        enableSimpleResponses: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
            ),
          ),
        ),
        identitySource: v.pipe(
          v.array(StringSchema),
          v.description(
            'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          ),
        ),
        identityValidationExpression: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
        ),
        jwtConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Audience: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                Issuer: v.intersect([
                  UriWithLengthBetween1And2048Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/deployments',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/deployments',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('A string with a length between [0-1024].'),
          ),
          stageName: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames',
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/domainnames',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        domainName: v.pipe(v.string(), v.description('A string with a length between [1-512].')),
        domainNameConfigurations: v.optional(
          v.pipe(
            v.array(DomainNameConfigurationSchema),
            v.description('The domain name configurations.'),
          ),
        ),
        mutualTlsAuthentication: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TruststoreUri: v.intersect([
                  UriWithLengthBetween1And2048Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                    ),
                  ),
                ]),
                TruststoreVersion: v.intersect([
                  StringWithLengthBetween1And64Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The mutual TLS authentication configuration for a custom domain name.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And1600Schema),
            v.description('Represents a collection of tags associated with the resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/integrations',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        connectionId: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-1024].')),
        ),
        connectionType: v.optional(
          v.pipe(
            v.picklist(['INTERNET', 'VPC_LINK']),
            v.description('Represents a connection type.'),
          ),
        ),
        contentHandlingStrategy: v.optional(
          v.pipe(
            v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
            v.description(
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            ),
          ),
        ),
        credentialsArn: v.optional(
          v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
        ),
        integrationMethod: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-64].')),
        ),
        integrationSubtype: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        ),
        integrationType: v.pipe(
          v.picklist(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
          v.description('Represents an API method integration type.'),
        ),
        integrationUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representation of a URI with a length between [1-2048].'),
          ),
        ),
        passthroughBehavior: v.optional(
          v.pipe(
            v.picklist(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES']),
            v.description(
              'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
            ),
          ),
        ),
        payloadFormatVersion: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-64].')),
        ),
        requestParameters: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And512Schema),
            v.description(
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            ),
          ),
        ),
        requestTemplates: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween0And32KSchema),
            v.description(
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            ),
          ),
        ),
        responseParameters: v.optional(
          v.pipe(
            v.record(v.string(), IntegrationParametersSchema),
            v.description(
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
            ),
          ),
        ),
        templateSelectionExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        ),
        timeoutInMillis: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(30000)),
            v.description('An integer with a value between [50-30000].'),
          ),
        ),
        tlsConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ServerNameToVerify: v.intersect([
                  StringWithLengthBetween1And512Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    sValidator('param', v.object({ apiId: v.string(), integrationId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    sValidator('param', v.object({ apiId: v.string(), integrationId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        contentHandlingStrategy: v.optional(
          v.pipe(
            v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
            v.description(
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            ),
          ),
        ),
        integrationResponseKey: v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
        responseParameters: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And512Schema),
            v.description(
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            ),
          ),
        ),
        responseTemplates: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween0And32KSchema),
            v.description(
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            ),
          ),
        ),
        templateSelectionExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/models',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        contentType: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-256].')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
        ),
        name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        schema: v.pipe(v.string(), v.description('A string with a length between [0-32768].')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/routes',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        apiKeyRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
            ),
          ),
        ),
        authorizationScopes: v.optional(
          v.pipe(
            v.array(StringWithLengthBetween1And64Schema),
            v.description(
              'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
            ),
          ),
        ),
        authorizationType: v.optional(
          v.pipe(
            v.picklist(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT']),
            v.description(
              'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
            ),
          ),
        ),
        authorizerId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
        modelSelectionExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        ),
        operationName: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-64].')),
        ),
        requestModels: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And128Schema),
            v.description('The route models.'),
          ),
        ),
        requestParameters: v.optional(
          v.pipe(
            v.record(v.string(), ParameterConstraintsSchema),
            v.description('The route parameters.'),
          ),
        ),
        routeKey: v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
        routeResponseSelectionExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        ),
        target: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    sValidator('param', v.object({ apiId: v.string(), routeId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    sValidator('param', v.object({ apiId: v.string(), routeId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        modelSelectionExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        ),
        responseModels: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And128Schema),
            v.description('The route models.'),
          ),
        ),
        responseParameters: v.optional(
          v.pipe(
            v.record(v.string(), ParameterConstraintsSchema),
            v.description('The route parameters.'),
          ),
        ),
        routeResponseKey: v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/stages',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/apis/:apiId/stages',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        accessLogSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DestinationArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the CloudWatch Logs log group to receive access logs.',
                    ),
                  ),
                ]),
                Format: v.intersect([
                  StringWithLengthBetween1And1024Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Settings for logging access in a stage.'),
          ),
        ),
        autoDeploy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
            ),
          ),
        ),
        clientCertificateId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
        defaultRouteSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataTraceEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    ),
                  ),
                ]),
                DetailedMetricsEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Specifies whether detailed metrics are enabled.')),
                ]),
                LoggingLevel: v.intersect([
                  LoggingLevelSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    ),
                  ),
                ]),
                ThrottlingBurstLimit: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Specifies the throttling burst limit.')),
                ]),
                ThrottlingRateLimit: v.intersect([
                  DoubleSchema,
                  v.pipe(v.any(), v.description('Specifies the throttling rate limit.')),
                ]),
              }),
            ),
            v.description('Represents a collection of route settings.'),
          ),
        ),
        deploymentId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
        description: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
        ),
        routeSettings: v.optional(
          v.pipe(
            v.record(v.string(), RouteSettingsSchema),
            v.description('The route settings map.'),
          ),
        ),
        stageName: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        stageVariables: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween0And2048Schema),
            v.description('The stage variable map.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And1600Schema),
            v.description('Represents a collection of tags associated with the resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks',
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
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
    '/v2/vpclinks',
    sValidator(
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
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        securityGroupIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description('A list of security group IDs for the VPC link.'),
          ),
        ),
        subnetIds: v.pipe(
          v.array(StringSchema),
          v.description('A list of subnet IDs to include in the VPC link.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And1600Schema),
            v.description('Represents a collection of tags associated with the resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/accesslogsettings',
    sValidator('param', v.object({ apiId: v.string(), stageName: v.string() })),
    sValidator(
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
  .get(
    '/v2/apis/:apiId',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    '/v2/apis/:apiId',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          basepath: v.string(),
          failOnWarnings: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        body: v.pipe(
          v.string(),
          v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          apiKeySelectionExpression: v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
          corsConfiguration: v.pipe(
            v.partial(
              v.object({
                AllowCredentials: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                AllowHeaders: v.intersect([
                  CorsHeaderListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                AllowMethods: v.intersect([
                  CorsMethodListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                AllowOrigins: v.intersect([
                  CorsOriginListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                ExposeHeaders: v.intersect([
                  CorsHeaderListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                MaxAge: v.intersect([
                  IntegerWithLengthBetweenMinus1And86400Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
            ),
          ),
          credentialsArn: v.pipe(
            v.string(),
            v.description('Represents an Amazon Resource Name (ARN).'),
          ),
          description: v.pipe(
            v.string(),
            v.description('A string with a length between [0-1024].'),
          ),
          disableSchemaValidation: v.pipe(
            v.boolean(),
            v.description(
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
            ),
          ),
          disableExecuteApiEndpoint: v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
            ),
          ),
          name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
          routeKey: v.pipe(
            v.string(),
            v.description(
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            ),
          ),
          routeSelectionExpression: v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
          target: v.pipe(
            v.string(),
            v.description('A string representation of a URI with a length between [1-2048].'),
          ),
          version: v.pipe(v.string(), v.description('A string with a length between [1-64].')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', v.object({ apiMappingId: v.string(), domainName: v.string() })),
    sValidator(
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
  .delete(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', v.object({ apiMappingId: v.string(), domainName: v.string() })),
    sValidator(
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
  .patch(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', v.object({ apiMappingId: v.string(), domainName: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        apiId: v.pipe(v.string(), v.description('The identifier.')),
        apiMappingKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            ),
          ),
        ),
        stage: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', v.object({ apiId: v.string(), authorizerId: v.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', v.object({ apiId: v.string(), authorizerId: v.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', v.object({ apiId: v.string(), authorizerId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          authorizerCredentialsArn: v.pipe(
            v.string(),
            v.description('Represents an Amazon Resource Name (ARN).'),
          ),
          authorizerPayloadFormatVersion: v.pipe(
            v.string(),
            v.description('A string with a length between [1-64].'),
          ),
          authorizerResultTtlInSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
            v.description('An integer with a value between [0-3600].'),
          ),
          authorizerType: v.pipe(
            v.picklist(['REQUEST', 'JWT']),
            v.description(
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
            ),
          ),
          authorizerUri: v.pipe(
            v.string(),
            v.description('A string representation of a URI with a length between [1-2048].'),
          ),
          enableSimpleResponses: v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
            ),
          ),
          identitySource: v.pipe(
            v.array(StringSchema),
            v.description(
              'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
            ),
          ),
          identityValidationExpression: v.pipe(
            v.string(),
            v.description('A string with a length between [0-1024].'),
          ),
          jwtConfiguration: v.pipe(
            v.partial(
              v.object({
                Audience: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
                Issuer: v.intersect([
                  UriWithLengthBetween1And2048Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
            ),
          ),
          name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/cors',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', v.object({ apiId: v.string(), deploymentId: v.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', v.object({ apiId: v.string(), deploymentId: v.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', v.object({ apiId: v.string(), deploymentId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('A string with a length between [0-1024].'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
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
  .delete(
    '/v2/domainnames/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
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
  .patch(
    '/v2/domainnames/:domainName',
    sValidator('param', v.object({ domainName: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          domainNameConfigurations: v.pipe(
            v.array(DomainNameConfigurationSchema),
            v.description('The domain name configurations.'),
          ),
          mutualTlsAuthentication: v.pipe(
            v.partial(
              v.object({
                TruststoreUri: v.intersect([
                  UriWithLengthBetween1And2048Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                    ),
                  ),
                ]),
                TruststoreVersion: v.intersect([
                  StringWithLengthBetween1And64Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The mutual TLS authentication configuration for a custom domain name.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', v.object({ apiId: v.string(), integrationId: v.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', v.object({ apiId: v.string(), integrationId: v.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', v.object({ apiId: v.string(), integrationId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          connectionId: v.pipe(
            v.string(),
            v.description('A string with a length between [1-1024].'),
          ),
          connectionType: v.pipe(
            v.picklist(['INTERNET', 'VPC_LINK']),
            v.description('Represents a connection type.'),
          ),
          contentHandlingStrategy: v.pipe(
            v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
            v.description(
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            ),
          ),
          credentialsArn: v.pipe(
            v.string(),
            v.description('Represents an Amazon Resource Name (ARN).'),
          ),
          description: v.pipe(
            v.string(),
            v.description('A string with a length between [0-1024].'),
          ),
          integrationMethod: v.pipe(
            v.string(),
            v.description('A string with a length between [1-64].'),
          ),
          integrationSubtype: v.pipe(
            v.string(),
            v.description('A string with a length between [1-128].'),
          ),
          integrationType: v.pipe(
            v.picklist(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
            v.description('Represents an API method integration type.'),
          ),
          integrationUri: v.pipe(
            v.string(),
            v.description('A string representation of a URI with a length between [1-2048].'),
          ),
          passthroughBehavior: v.pipe(
            v.picklist(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES']),
            v.description(
              'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
            ),
          ),
          payloadFormatVersion: v.pipe(
            v.string(),
            v.description('A string with a length between [1-64].'),
          ),
          requestParameters: v.pipe(
            v.record(v.string(), StringWithLengthBetween1And512Schema),
            v.description(
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            ),
          ),
          requestTemplates: v.pipe(
            v.record(v.string(), StringWithLengthBetween0And32KSchema),
            v.description(
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            ),
          ),
          responseParameters: v.pipe(
            v.record(v.string(), IntegrationParametersSchema),
            v.description(
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
            ),
          ),
          templateSelectionExpression: v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
          timeoutInMillis: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(30000)),
            v.description('An integer with a value between [50-30000].'),
          ),
          tlsConfig: v.pipe(
            v.partial(
              v.object({
                ServerNameToVerify: v.intersect([
                  StringWithLengthBetween1And512Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), integrationId: v.string(), integrationResponseId: v.string() }),
    ),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), integrationId: v.string(), integrationResponseId: v.string() }),
    ),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), integrationId: v.string(), integrationResponseId: v.string() }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          contentHandlingStrategy: v.pipe(
            v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
            v.description(
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            ),
          ),
          integrationResponseKey: v.pipe(
            v.string(),
            v.description(
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            ),
          ),
          responseParameters: v.pipe(
            v.record(v.string(), StringWithLengthBetween1And512Schema),
            v.description(
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            ),
          ),
          responseTemplates: v.pipe(
            v.record(v.string(), StringWithLengthBetween0And32KSchema),
            v.description(
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            ),
          ),
          templateSelectionExpression: v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', v.object({ apiId: v.string(), modelId: v.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', v.object({ apiId: v.string(), modelId: v.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', v.object({ apiId: v.string(), modelId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          contentType: v.pipe(v.string(), v.description('A string with a length between [1-256].')),
          description: v.pipe(
            v.string(),
            v.description('A string with a length between [0-1024].'),
          ),
          name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
          schema: v.pipe(v.string(), v.description('A string with a length between [0-32768].')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', v.object({ apiId: v.string(), routeId: v.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', v.object({ apiId: v.string(), routeId: v.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', v.object({ apiId: v.string(), routeId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          apiKeyRequired: v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
            ),
          ),
          authorizationScopes: v.pipe(
            v.array(StringWithLengthBetween1And64Schema),
            v.description(
              'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
            ),
          ),
          authorizationType: v.pipe(
            v.picklist(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT']),
            v.description(
              'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
            ),
          ),
          authorizerId: v.pipe(v.string(), v.description('The identifier.')),
          modelSelectionExpression: v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
          operationName: v.pipe(
            v.string(),
            v.description('A string with a length between [1-64].'),
          ),
          requestModels: v.pipe(
            v.record(v.string(), StringWithLengthBetween1And128Schema),
            v.description('The route models.'),
          ),
          requestParameters: v.pipe(
            v.record(v.string(), ParameterConstraintsSchema),
            v.description('The route parameters.'),
          ),
          routeKey: v.pipe(
            v.string(),
            v.description(
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            ),
          ),
          routeResponseSelectionExpression: v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
          target: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/requestparameters/:requestParameterKey',
    sValidator(
      'param',
      v.object({ apiId: v.string(), requestParameterKey: v.string(), routeId: v.string() }),
    ),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }),
    ),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }),
    ),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          modelSelectionExpression: v.pipe(
            v.string(),
            v.description(
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            ),
          ),
          responseModels: v.pipe(
            v.record(v.string(), StringWithLengthBetween1And128Schema),
            v.description('The route models.'),
          ),
          responseParameters: v.pipe(
            v.record(v.string(), ParameterConstraintsSchema),
            v.description('The route parameters.'),
          ),
          routeResponseKey: v.pipe(
            v.string(),
            v.description(
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/routesettings/:routeKey',
    sValidator(
      'param',
      v.object({ apiId: v.string(), routeKey: v.string(), stageName: v.string() }),
    ),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', v.object({ apiId: v.string(), stageName: v.string() })),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', v.object({ apiId: v.string(), stageName: v.string() })),
    sValidator(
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
  .patch(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', v.object({ apiId: v.string(), stageName: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          accessLogSettings: v.pipe(
            v.partial(
              v.object({
                DestinationArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the CloudWatch Logs log group to receive access logs.',
                    ),
                  ),
                ]),
                Format: v.intersect([
                  StringWithLengthBetween1And1024Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Settings for logging access in a stage.'),
          ),
          autoDeploy: v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
            ),
          ),
          clientCertificateId: v.pipe(v.string(), v.description('The identifier.')),
          defaultRouteSettings: v.pipe(
            v.partial(
              v.object({
                DataTraceEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    ),
                  ),
                ]),
                DetailedMetricsEnabled: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Specifies whether detailed metrics are enabled.')),
                ]),
                LoggingLevel: v.intersect([
                  LoggingLevelSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    ),
                  ),
                ]),
                ThrottlingBurstLimit: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Specifies the throttling burst limit.')),
                ]),
                ThrottlingRateLimit: v.intersect([
                  DoubleSchema,
                  v.pipe(v.any(), v.description('Specifies the throttling rate limit.')),
                ]),
              }),
            ),
            v.description('Represents a collection of route settings.'),
          ),
          deploymentId: v.pipe(v.string(), v.description('The identifier.')),
          description: v.pipe(
            v.string(),
            v.description('A string with a length between [0-1024].'),
          ),
          routeSettings: v.pipe(
            v.record(v.string(), RouteSettingsSchema),
            v.description('The route settings map.'),
          ),
          stageVariables: v.pipe(
            v.record(v.string(), StringWithLengthBetween0And2048Schema),
            v.description('The stage variable map.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', v.object({ vpcLinkId: v.string() })),
    sValidator(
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
  .delete(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', v.object({ vpcLinkId: v.string() })),
    sValidator(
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
  .patch(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', v.object({ vpcLinkId: v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/exports/:specification#outputType',
    sValidator('param', v.object({ apiId: v.string(), specification: v.string() })),
    sValidator(
      'query',
      v.object({
        exportVersion: v.optional(v.string()),
        includeExtensions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        outputType: v.string(),
        stageName: v.optional(v.string()),
      }),
    ),
    sValidator(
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
  .delete(
    '/v2/apis/:apiId/stages/:stageName/cache/authorizers',
    sValidator('param', v.object({ apiId: v.string(), stageName: v.string() })),
    sValidator(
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
  .get(
    '/v2/apis/:apiId/models/:modelId/template',
    sValidator('param', v.object({ apiId: v.string(), modelId: v.string() })),
    sValidator(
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
  .get(
    '/v2/tags/:resource-arn',
    sValidator('param', v.object({ 'resource-arn': v.string() })),
    sValidator(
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
    '/v2/tags/:resource-arn',
    sValidator('param', v.object({ 'resource-arn': v.string() })),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          tags: v.pipe(
            v.record(v.string(), StringWithLengthBetween1And1600Schema),
            v.description('Represents a collection of tags associated with the resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/tags/:resource-arn#tagKeys',
    sValidator('param', v.object({ 'resource-arn': v.string() })),
    sValidator(
      'query',
      v.object({
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    ),
    sValidator(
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
