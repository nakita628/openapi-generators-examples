import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/apis',
    sValidator(
      'query',
      type({
        'basepath?': 'string',
        'failOnWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        body: type('string').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'apiKeySelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'corsConfiguration?': type({
          'AllowCredentials?': type(BooleanSchema).and(
            type('unknown').describe(
              'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
            ),
          ),
          'AllowHeaders?': type(CorsHeaderListSchema).and(
            type('unknown').describe(
              'Represents a collection of allowed headers. Supported only for HTTP APIs.',
            ),
          ),
          'AllowMethods?': type(CorsMethodListSchema).and(
            type('unknown').describe(
              'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
            ),
          ),
          'AllowOrigins?': type(CorsOriginListSchema).and(
            type('unknown').describe(
              'Represents a collection of allowed origins. Supported only for HTTP APIs.',
            ),
          ),
          'ExposeHeaders?': type(CorsHeaderListSchema).and(
            type('unknown').describe(
              'Represents a collection of exposed headers. Supported only for HTTP APIs.',
            ),
          ),
          'MaxAge?': type(IntegerWithLengthBetweenMinus1And86400Schema).and(
            type('unknown').describe(
              'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
            ),
          ),
        }).describe(
          'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        ),
        'credentialsArn?': type('string').describe('Represents an Amazon Resource Name (ARN).'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'disableSchemaValidation?': type('boolean').describe(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
        'disableExecuteApiEndpoint?': type('boolean').describe(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
        name: type('string').describe('A string with a length between [1-128].'),
        protocolType: type("'WEBSOCKET' | 'HTTP'").describe('Represents a protocol type.'),
        'routeKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'routeSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'tags?': type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
          'Represents a collection of tags associated with the resource.',
        ),
        'target?': type('string').describe(
          'A string representation of a URI with a length between [1-2048].',
        ),
        'version?': type('string').describe('A string with a length between [1-64].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings',
    sValidator('param', type({ domainName: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domainnames/:domainName/apimappings',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        apiId: type('string').describe('The identifier.'),
        'apiMappingKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        stage: type('string').describe('A string with a length between [1-128].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers',
    sValidator('param', type({ apiId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/authorizers',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'authorizerCredentialsArn?': type('string').describe(
          'Represents an Amazon Resource Name (ARN).',
        ),
        'authorizerPayloadFormatVersion?': type('string').describe(
          'A string with a length between [1-64].',
        ),
        'authorizerResultTtlInSeconds?': type(
          'number.integer >= 0 & number.integer <= 3600',
        ).describe('An integer with a value between [0-3600].'),
        authorizerType: type("'REQUEST' | 'JWT'").describe(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
        'authorizerUri?': type('string').describe(
          'A string representation of a URI with a length between [1-2048].',
        ),
        'enableSimpleResponses?': type('boolean').describe(
          'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        ),
        identitySource: type(StringSchema)
          .array()
          .describe(
            'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          ),
        'identityValidationExpression?': type('string').describe(
          'A string with a length between [0-1024].',
        ),
        'jwtConfiguration?': type({
          'Audience?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
            ),
          ),
          'Issuer?': type(UriWithLengthBetween1And2048Schema).and(
            type('unknown').describe(
              'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
            ),
          ),
        }).describe(
          'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        ),
        name: type('string').describe('A string with a length between [1-128].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/deployments',
    sValidator('param', type({ apiId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/deployments',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'stageName?': type('string').describe('A string with a length between [1-128].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domainnames',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        domainName: type('string').describe('A string with a length between [1-512].'),
        'domainNameConfigurations?': type(DomainNameConfigurationSchema)
          .array()
          .describe('The domain name configurations.'),
        'mutualTlsAuthentication?': type({
          'TruststoreUri?': type(UriWithLengthBetween1And2048Schema).and(
            type('unknown').describe(
              'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
            ),
          ),
          'TruststoreVersion?': type(StringWithLengthBetween1And64Schema).and(
            type('unknown').describe(
              'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
            ),
          ),
        }).describe('The mutual TLS authentication configuration for a custom domain name.'),
        'tags?': type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
          'Represents a collection of tags associated with the resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations',
    sValidator('param', type({ apiId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/integrations',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'connectionId?': type('string').describe('A string with a length between [1-1024].'),
        'connectionType?': type("'INTERNET' | 'VPC_LINK'").describe(
          'Represents a connection type.',
        ),
        'contentHandlingStrategy?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        ),
        'credentialsArn?': type('string').describe('Represents an Amazon Resource Name (ARN).'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'integrationMethod?': type('string').describe('A string with a length between [1-64].'),
        'integrationSubtype?': type('string').describe('A string with a length between [1-128].'),
        integrationType: type("'AWS' | 'HTTP' | 'MOCK' | 'HTTP_PROXY' | 'AWS_PROXY'").describe(
          'Represents an API method integration type.',
        ),
        'integrationUri?': type('string').describe(
          'A string representation of a URI with a length between [1-2048].',
        ),
        'passthroughBehavior?': type("'WHEN_NO_MATCH' | 'NEVER' | 'WHEN_NO_TEMPLATES'").describe(
          'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        ),
        'payloadFormatVersion?': type('string').describe('A string with a length between [1-64].'),
        'requestParameters?': type({ '[string]': StringWithLengthBetween1And512Schema }).describe(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
        'requestTemplates?': type({ '[string]': StringWithLengthBetween0And32KSchema }).describe(
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        ),
        'responseParameters?': type({ '[string]': IntegrationParametersSchema }).describe(
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
        ),
        'templateSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'timeoutInMillis?': type('number.integer >= 50 & number.integer <= 30000').describe(
          'An integer with a value between [50-30000].',
        ),
        'tlsConfig?': type({
          'ServerNameToVerify?': type(StringWithLengthBetween1And512Schema).and(
            type('unknown').describe(
              "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
            ),
          ),
        }).describe(
          'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    sValidator('param', type({ apiId: 'string', integrationId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    sValidator('param', type({ apiId: 'string', integrationId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'contentHandlingStrategy?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        ),
        integrationResponseKey: type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'responseParameters?': type({ '[string]': StringWithLengthBetween1And512Schema }).describe(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
        'responseTemplates?': type({ '[string]': StringWithLengthBetween0And32KSchema }).describe(
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        ),
        'templateSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models',
    sValidator('param', type({ apiId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/models',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'contentType?': type('string').describe('A string with a length between [1-256].'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        name: type('string').describe('A string with a length between [1-128].'),
        schema: type('string').describe('A string with a length between [0-32768].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes',
    sValidator('param', type({ apiId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/routes',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'apiKeyRequired?': type('boolean').describe(
          'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        ),
        'authorizationScopes?': type(StringWithLengthBetween1And64Schema)
          .array()
          .describe(
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
        'authorizationType?': type("'NONE' | 'AWS_IAM' | 'CUSTOM' | 'JWT'").describe(
          'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        ),
        'authorizerId?': type('string').describe('The identifier.'),
        'modelSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'operationName?': type('string').describe('A string with a length between [1-64].'),
        'requestModels?': type({ '[string]': StringWithLengthBetween1And128Schema }).describe(
          'The route models.',
        ),
        'requestParameters?': type({ '[string]': ParameterConstraintsSchema }).describe(
          'The route parameters.',
        ),
        routeKey: type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'routeResponseSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'target?': type('string').describe('A string with a length between [1-128].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    sValidator('param', type({ apiId: 'string', routeId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    sValidator('param', type({ apiId: 'string', routeId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'modelSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'responseModels?': type({ '[string]': StringWithLengthBetween1And128Schema }).describe(
          'The route models.',
        ),
        'responseParameters?': type({ '[string]': ParameterConstraintsSchema }).describe(
          'The route parameters.',
        ),
        routeResponseKey: type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/stages',
    sValidator('param', type({ apiId: 'string' })),
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/stages',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'accessLogSettings?': type({
          'DestinationArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The ARN of the CloudWatch Logs log group to receive access logs.',
            ),
          ),
          'Format?': type(StringWithLengthBetween1And1024Schema).and(
            type('unknown').describe(
              'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
            ),
          ),
        }).describe('Settings for logging access in a stage.'),
        'autoDeploy?': type('boolean').describe(
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        ),
        'clientCertificateId?': type('string').describe('The identifier.'),
        'defaultRouteSettings?': type({
          'DataTraceEnabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
            ),
          ),
          'DetailedMetricsEnabled?': type(BooleanSchema).and(
            type('unknown').describe('Specifies whether detailed metrics are enabled.'),
          ),
          'LoggingLevel?': type(LoggingLevelSchema).and(
            type('unknown').describe(
              'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
            ),
          ),
          'ThrottlingBurstLimit?': type(IntegerSchema).and(
            type('unknown').describe('Specifies the throttling burst limit.'),
          ),
          'ThrottlingRateLimit?': type(DoubleSchema).and(
            type('unknown').describe('Specifies the throttling rate limit.'),
          ),
        }).describe('Represents a collection of route settings.'),
        'deploymentId?': type('string').describe('The identifier.'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'routeSettings?': type({ '[string]': RouteSettingsSchema }).describe(
          'The route settings map.',
        ),
        stageName: type('string').describe('A string with a length between [1-128].'),
        'stageVariables?': type({ '[string]': StringWithLengthBetween0And2048Schema }).describe(
          'The stage variable map.',
        ),
        'tags?': type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
          'Represents a collection of tags associated with the resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vpclinks',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string').describe('A string with a length between [1-128].'),
        'securityGroupIds?': type(StringSchema)
          .array()
          .describe('A list of security group IDs for the VPC link.'),
        subnetIds: type(StringSchema)
          .array()
          .describe('A list of subnet IDs to include in the VPC link.'),
        'tags?': type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
          'Represents a collection of tags associated with the resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/accesslogsettings',
    sValidator('param', type({ apiId: 'string', stageName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/apis/:apiId',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'query',
      type({
        'basepath?': 'string',
        'failOnWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        body: type('string').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'apiKeySelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'corsConfiguration?': type({
          'AllowCredentials?': type(BooleanSchema).and(
            type('unknown').describe(
              'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
            ),
          ),
          'AllowHeaders?': type(CorsHeaderListSchema).and(
            type('unknown').describe(
              'Represents a collection of allowed headers. Supported only for HTTP APIs.',
            ),
          ),
          'AllowMethods?': type(CorsMethodListSchema).and(
            type('unknown').describe(
              'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
            ),
          ),
          'AllowOrigins?': type(CorsOriginListSchema).and(
            type('unknown').describe(
              'Represents a collection of allowed origins. Supported only for HTTP APIs.',
            ),
          ),
          'ExposeHeaders?': type(CorsHeaderListSchema).and(
            type('unknown').describe(
              'Represents a collection of exposed headers. Supported only for HTTP APIs.',
            ),
          ),
          'MaxAge?': type(IntegerWithLengthBetweenMinus1And86400Schema).and(
            type('unknown').describe(
              'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
            ),
          ),
        }).describe(
          'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        ),
        'credentialsArn?': type('string').describe('Represents an Amazon Resource Name (ARN).'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'disableSchemaValidation?': type('boolean').describe(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
        'disableExecuteApiEndpoint?': type('boolean').describe(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
        'name?': type('string').describe('A string with a length between [1-128].'),
        'routeKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'routeSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'target?': type('string').describe(
          'A string representation of a URI with a length between [1-2048].',
        ),
        'version?': type('string').describe('A string with a length between [1-64].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', type({ apiMappingId: 'string', domainName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', type({ apiMappingId: 'string', domainName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    sValidator('param', type({ apiMappingId: 'string', domainName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        apiId: type('string').describe('The identifier.'),
        'apiMappingKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'stage?': type('string').describe('A string with a length between [1-128].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', type({ apiId: 'string', authorizerId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', type({ apiId: 'string', authorizerId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    sValidator('param', type({ apiId: 'string', authorizerId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'authorizerCredentialsArn?': type('string').describe(
          'Represents an Amazon Resource Name (ARN).',
        ),
        'authorizerPayloadFormatVersion?': type('string').describe(
          'A string with a length between [1-64].',
        ),
        'authorizerResultTtlInSeconds?': type(
          'number.integer >= 0 & number.integer <= 3600',
        ).describe('An integer with a value between [0-3600].'),
        'authorizerType?': type("'REQUEST' | 'JWT'").describe(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
        'authorizerUri?': type('string').describe(
          'A string representation of a URI with a length between [1-2048].',
        ),
        'enableSimpleResponses?': type('boolean').describe(
          'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        ),
        'identitySource?': type(StringSchema)
          .array()
          .describe(
            'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          ),
        'identityValidationExpression?': type('string').describe(
          'A string with a length between [0-1024].',
        ),
        'jwtConfiguration?': type({
          'Audience?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
            ),
          ),
          'Issuer?': type(UriWithLengthBetween1And2048Schema).and(
            type('unknown').describe(
              'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
            ),
          ),
        }).describe(
          'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        ),
        'name?': type('string').describe('A string with a length between [1-128].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/cors',
    sValidator('param', type({ apiId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', type({ apiId: 'string', deploymentId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', type({ apiId: 'string', deploymentId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/deployments/:deploymentId',
    sValidator('param', type({ apiId: 'string', deploymentId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ 'description?': type('string').describe('A string with a length between [0-1024].') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domainnames/:domainName',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/domainnames/:domainName',
    sValidator('param', type({ domainName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'domainNameConfigurations?': type(DomainNameConfigurationSchema)
          .array()
          .describe('The domain name configurations.'),
        'mutualTlsAuthentication?': type({
          'TruststoreUri?': type(UriWithLengthBetween1And2048Schema).and(
            type('unknown').describe(
              'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
            ),
          ),
          'TruststoreVersion?': type(StringWithLengthBetween1And64Schema).and(
            type('unknown').describe(
              'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
            ),
          ),
        }).describe('The mutual TLS authentication configuration for a custom domain name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', type({ apiId: 'string', integrationId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', type({ apiId: 'string', integrationId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId',
    sValidator('param', type({ apiId: 'string', integrationId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'connectionId?': type('string').describe('A string with a length between [1-1024].'),
        'connectionType?': type("'INTERNET' | 'VPC_LINK'").describe(
          'Represents a connection type.',
        ),
        'contentHandlingStrategy?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        ),
        'credentialsArn?': type('string').describe('Represents an Amazon Resource Name (ARN).'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'integrationMethod?': type('string').describe('A string with a length between [1-64].'),
        'integrationSubtype?': type('string').describe('A string with a length between [1-128].'),
        'integrationType?': type("'AWS' | 'HTTP' | 'MOCK' | 'HTTP_PROXY' | 'AWS_PROXY'").describe(
          'Represents an API method integration type.',
        ),
        'integrationUri?': type('string').describe(
          'A string representation of a URI with a length between [1-2048].',
        ),
        'passthroughBehavior?': type("'WHEN_NO_MATCH' | 'NEVER' | 'WHEN_NO_TEMPLATES'").describe(
          'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        ),
        'payloadFormatVersion?': type('string').describe('A string with a length between [1-64].'),
        'requestParameters?': type({ '[string]': StringWithLengthBetween1And512Schema }).describe(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
        'requestTemplates?': type({ '[string]': StringWithLengthBetween0And32KSchema }).describe(
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        ),
        'responseParameters?': type({ '[string]': IntegrationParametersSchema }).describe(
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
        ),
        'templateSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'timeoutInMillis?': type('number.integer >= 50 & number.integer <= 30000').describe(
          'An integer with a value between [50-30000].',
        ),
        'tlsConfig?': type({
          'ServerNameToVerify?': type(StringWithLengthBetween1And512Schema).and(
            type('unknown').describe(
              "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
            ),
          ),
        }).describe(
          'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      type({ apiId: 'string', integrationId: 'string', integrationResponseId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      type({ apiId: 'string', integrationId: 'string', integrationResponseId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    sValidator(
      'param',
      type({ apiId: 'string', integrationId: 'string', integrationResponseId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'contentHandlingStrategy?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        ),
        'integrationResponseKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'responseParameters?': type({ '[string]': StringWithLengthBetween1And512Schema }).describe(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
        'responseTemplates?': type({ '[string]': StringWithLengthBetween0And32KSchema }).describe(
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        ),
        'templateSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', type({ apiId: 'string', modelId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', type({ apiId: 'string', modelId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/models/:modelId',
    sValidator('param', type({ apiId: 'string', modelId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'contentType?': type('string').describe('A string with a length between [1-256].'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'name?': type('string').describe('A string with a length between [1-128].'),
        'schema?': type('string').describe('A string with a length between [0-32768].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', type({ apiId: 'string', routeId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', type({ apiId: 'string', routeId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/routes/:routeId',
    sValidator('param', type({ apiId: 'string', routeId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'apiKeyRequired?': type('boolean').describe(
          'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        ),
        'authorizationScopes?': type(StringWithLengthBetween1And64Schema)
          .array()
          .describe(
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
        'authorizationType?': type("'NONE' | 'AWS_IAM' | 'CUSTOM' | 'JWT'").describe(
          'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        ),
        'authorizerId?': type('string').describe('The identifier.'),
        'modelSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'operationName?': type('string').describe('A string with a length between [1-64].'),
        'requestModels?': type({ '[string]': StringWithLengthBetween1And128Schema }).describe(
          'The route models.',
        ),
        'requestParameters?': type({ '[string]': ParameterConstraintsSchema }).describe(
          'The route parameters.',
        ),
        'routeKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'routeResponseSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'target?': type('string').describe('A string with a length between [1-128].'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/requestparameters/:requestParameterKey',
    sValidator(
      'param',
      type({ apiId: 'string', requestParameterKey: 'string', routeId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator('param', type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator('param', type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    sValidator('param', type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'modelSelectionExpression?': type('string').describe(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
        'responseModels?': type({ '[string]': StringWithLengthBetween1And128Schema }).describe(
          'The route models.',
        ),
        'responseParameters?': type({ '[string]': ParameterConstraintsSchema }).describe(
          'The route parameters.',
        ),
        'routeResponseKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/routesettings/:routeKey',
    sValidator('param', type({ apiId: 'string', routeKey: 'string', stageName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', type({ apiId: 'string', stageName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', type({ apiId: 'string', stageName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/stages/:stageName',
    sValidator('param', type({ apiId: 'string', stageName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'accessLogSettings?': type({
          'DestinationArn?': type(ArnSchema).and(
            type('unknown').describe(
              'The ARN of the CloudWatch Logs log group to receive access logs.',
            ),
          ),
          'Format?': type(StringWithLengthBetween1And1024Schema).and(
            type('unknown').describe(
              'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
            ),
          ),
        }).describe('Settings for logging access in a stage.'),
        'autoDeploy?': type('boolean').describe(
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        ),
        'clientCertificateId?': type('string').describe('The identifier.'),
        'defaultRouteSettings?': type({
          'DataTraceEnabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
            ),
          ),
          'DetailedMetricsEnabled?': type(BooleanSchema).and(
            type('unknown').describe('Specifies whether detailed metrics are enabled.'),
          ),
          'LoggingLevel?': type(LoggingLevelSchema).and(
            type('unknown').describe(
              'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
            ),
          ),
          'ThrottlingBurstLimit?': type(IntegerSchema).and(
            type('unknown').describe('Specifies the throttling burst limit.'),
          ),
          'ThrottlingRateLimit?': type(DoubleSchema).and(
            type('unknown').describe('Specifies the throttling rate limit.'),
          ),
        }).describe('Represents a collection of route settings.'),
        'deploymentId?': type('string').describe('The identifier.'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'routeSettings?': type({ '[string]': RouteSettingsSchema }).describe(
          'The route settings map.',
        ),
        'stageVariables?': type({ '[string]': StringWithLengthBetween0And2048Schema }).describe(
          'The stage variable map.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', type({ vpcLinkId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', type({ vpcLinkId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/vpclinks/:vpcLinkId',
    sValidator('param', type({ vpcLinkId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ 'name?': type('string').describe('A string with a length between [1-128].') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/exports/:specification#outputType',
    sValidator('param', type({ apiId: 'string', specification: 'string' })),
    sValidator(
      'query',
      type({
        'exportVersion?': 'string',
        'includeExtensions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        outputType: 'string',
        'stageName?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/cache/authorizers',
    sValidator('param', type({ apiId: 'string', stageName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models/:modelId/template',
    sValidator('param', type({ apiId: 'string', modelId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tags/:resource-arn',
    sValidator('param', type({ 'resource-arn': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tags/:resource-arn',
    sValidator('param', type({ 'resource-arn': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'tags?': type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
          'Represents a collection of tags associated with the resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/tags/:resource-arn#tagKeys',
    sValidator('param', type({ 'resource-arn': 'string' })),
    sValidator(
      'query',
      type({
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
