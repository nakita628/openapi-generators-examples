import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  BooleanSchema,
  CorsHeaderListSchema,
  CorsMethodListSchema,
  CorsOriginListSchema,
  CreateApiMappingResponseSchema,
  CreateApiResponseSchema,
  CreateAuthorizerResponseSchema,
  CreateDeploymentResponseSchema,
  CreateDomainNameResponseSchema,
  CreateIntegrationResponseResponseSchema,
  CreateIntegrationResultSchema,
  CreateModelResponseSchema,
  CreateRouteResponseResponseSchema,
  CreateRouteResultSchema,
  CreateStageResponseSchema,
  CreateVpcLinkResponseSchema,
  DeleteVpcLinkResponseSchema,
  DomainNameConfigurationSchema,
  DoubleSchema,
  ExportApiResponseSchema,
  GetApiMappingResponseSchema,
  GetApiMappingsResponseSchema,
  GetApiResponseSchema,
  GetApisResponseSchema,
  GetAuthorizerResponseSchema,
  GetAuthorizersResponseSchema,
  GetDeploymentResponseSchema,
  GetDeploymentsResponseSchema,
  GetDomainNameResponseSchema,
  GetDomainNamesResponseSchema,
  GetIntegrationResponseResponseSchema,
  GetIntegrationResponsesResponseSchema,
  GetIntegrationResultSchema,
  GetIntegrationsResponseSchema,
  GetModelResponseSchema,
  GetModelTemplateResponseSchema,
  GetModelsResponseSchema,
  GetRouteResponseResponseSchema,
  GetRouteResponsesResponseSchema,
  GetRouteResultSchema,
  GetRoutesResponseSchema,
  GetStageResponseSchema,
  GetStagesResponseSchema,
  GetTagsResponseSchema,
  GetVpcLinkResponseSchema,
  GetVpcLinksResponseSchema,
  ImportApiResponseSchema,
  IntegerSchema,
  IntegerWithLengthBetweenMinus1And86400Schema,
  IntegrationParametersSchema,
  ListOfStringSchema,
  LoggingLevelSchema,
  ParameterConstraintsSchema,
  ReimportApiResponseSchema,
  RouteSettingsSchema,
  StringSchema,
  StringWithLengthBetween0And2048Schema,
  StringWithLengthBetween0And32KSchema,
  StringWithLengthBetween1And1024Schema,
  StringWithLengthBetween1And128Schema,
  StringWithLengthBetween1And1600Schema,
  StringWithLengthBetween1And512Schema,
  StringWithLengthBetween1And64Schema,
  TagResourceResponseSchema,
  UpdateApiMappingResponseSchema,
  UpdateApiResponseSchema,
  UpdateAuthorizerResponseSchema,
  UpdateDeploymentResponseSchema,
  UpdateDomainNameResponseSchema,
  UpdateIntegrationResponseResponseSchema,
  UpdateIntegrationResultSchema,
  UpdateModelResponseSchema,
  UpdateRouteResponseResponseSchema,
  UpdateRouteResultSchema,
  UpdateStageResponseSchema,
  UpdateVpcLinkResponseSchema,
  UriWithLengthBetween1And2048Schema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Apis: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2Apis: t.procedure
    .input(
      type({
        'basepath?': 'string',
        'failOnWarnings?': 'boolean',
        body: type('string').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
      }),
    )
    .output(ImportApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Apis: t.procedure
    .input(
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
    )
    .output(CreateApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainNameApimappings: t.procedure
    .input(type({ domainName: 'string', 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetApiMappingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DomainnamesDomainNameApimappings: t.procedure
    .input(
      type({
        domainName: 'string',
        apiId: type('string').describe('The identifier.'),
        'apiMappingKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        stage: type('string').describe('A string with a length between [1-128].'),
      }),
    )
    .output(CreateApiMappingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdAuthorizers: t.procedure
    .input(type({ apiId: 'string', 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetAuthorizersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdAuthorizers: t.procedure
    .input(
      type({
        apiId: 'string',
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
    )
    .output(CreateAuthorizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdDeployments: t.procedure
    .input(type({ apiId: 'string', 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdDeployments: t.procedure
    .input(
      type({
        apiId: 'string',
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'stageName?': type('string').describe('A string with a length between [1-128].'),
      }),
    )
    .output(CreateDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Domainnames: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetDomainNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Domainnames: t.procedure
    .input(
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
    )
    .output(CreateDomainNameResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrations: t.procedure
    .input(type({ apiId: 'string', 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdIntegrations: t.procedure
    .input(
      type({
        apiId: 'string',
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
    )
    .output(CreateIntegrationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses: t.procedure
    .input(
      type({
        apiId: 'string',
        integrationId: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(GetIntegrationResponsesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses: t.procedure
    .input(
      type({
        apiId: 'string',
        integrationId: 'string',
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
    )
    .output(CreateIntegrationResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModels: t.procedure
    .input(type({ apiId: 'string', 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdModels: t.procedure
    .input(
      type({
        apiId: 'string',
        'contentType?': type('string').describe('A string with a length between [1-256].'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        name: type('string').describe('A string with a length between [1-128].'),
        schema: type('string').describe('A string with a length between [0-32768].'),
      }),
    )
    .output(CreateModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutes: t.procedure
    .input(type({ apiId: 'string', 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetRoutesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdRoutes: t.procedure
    .input(
      type({
        apiId: 'string',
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
    )
    .output(CreateRouteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteIdRouteresponses: t.procedure
    .input(
      type({ apiId: 'string', 'maxResults?': 'string', 'nextToken?': 'string', routeId: 'string' }),
    )
    .output(GetRouteResponsesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdRoutesRouteIdRouteresponses: t.procedure
    .input(
      type({
        apiId: 'string',
        routeId: 'string',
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
    )
    .output(CreateRouteResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdStages: t.procedure
    .input(type({ apiId: 'string', 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetStagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdStages: t.procedure
    .input(
      type({
        apiId: 'string',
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
    )
    .output(CreateStageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Vpclinks: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetVpcLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Vpclinks: t.procedure
    .input(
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
    )
    .output(CreateVpcLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameAccesslogsettings: t.procedure
    .input(type({ apiId: 'string', stageName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiId: t.procedure
    .input(type({ apiId: 'string' }))
    .output(GetApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ApisApiId: t.procedure
    .input(
      type({
        apiId: 'string',
        'basepath?': 'string',
        'failOnWarnings?': 'boolean',
        body: type('string').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
      }),
    )
    .output(ReimportApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiId: t.procedure.input(type({ apiId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2ApisApiId: t.procedure
    .input(
      type({
        apiId: 'string',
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
    )
    .output(UpdateApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
    .input(type({ apiMappingId: 'string', domainName: 'string' }))
    .output(GetApiMappingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
    .input(type({ apiMappingId: 'string', domainName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
    .input(
      type({
        apiMappingId: 'string',
        domainName: 'string',
        apiId: type('string').describe('The identifier.'),
        'apiMappingKey?': type('string').describe(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
        'stage?': type('string').describe('A string with a length between [1-128].'),
      }),
    )
    .output(UpdateApiMappingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdAuthorizersAuthorizerId: t.procedure
    .input(type({ apiId: 'string', authorizerId: 'string' }))
    .output(GetAuthorizerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdAuthorizersAuthorizerId: t.procedure
    .input(type({ apiId: 'string', authorizerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdAuthorizersAuthorizerId: t.procedure
    .input(
      type({
        apiId: 'string',
        authorizerId: 'string',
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
    )
    .output(UpdateAuthorizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdCors: t.procedure.input(type({ apiId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ApisApiIdDeploymentsDeploymentId: t.procedure
    .input(type({ apiId: 'string', deploymentId: 'string' }))
    .output(GetDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdDeploymentsDeploymentId: t.procedure
    .input(type({ apiId: 'string', deploymentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdDeploymentsDeploymentId: t.procedure
    .input(
      type({
        apiId: 'string',
        deploymentId: 'string',
        'description?': type('string').describe('A string with a length between [0-1024].'),
      }),
    )
    .output(UpdateDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainName: t.procedure
    .input(type({ domainName: 'string' }))
    .output(GetDomainNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainnamesDomainName: t.procedure.input(type({ domainName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2DomainnamesDomainName: t.procedure
    .input(
      type({
        domainName: 'string',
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
    )
    .output(UpdateDomainNameResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationId: t.procedure
    .input(type({ apiId: 'string', integrationId: 'string' }))
    .output(GetIntegrationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdIntegrationsIntegrationId: t.procedure
    .input(type({ apiId: 'string', integrationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdIntegrationsIntegrationId: t.procedure
    .input(
      type({
        apiId: 'string',
        integrationId: 'string',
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
    )
    .output(UpdateIntegrationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
    .input(type({ apiId: 'string', integrationId: 'string', integrationResponseId: 'string' }))
    .output(GetIntegrationResponseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
    .input(type({ apiId: 'string', integrationId: 'string', integrationResponseId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
    .input(
      type({
        apiId: 'string',
        integrationId: 'string',
        integrationResponseId: 'string',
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
    )
    .output(UpdateIntegrationResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModelsModelId: t.procedure
    .input(type({ apiId: 'string', modelId: 'string' }))
    .output(GetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdModelsModelId: t.procedure
    .input(type({ apiId: 'string', modelId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdModelsModelId: t.procedure
    .input(
      type({
        apiId: 'string',
        modelId: 'string',
        'contentType?': type('string').describe('A string with a length between [1-256].'),
        'description?': type('string').describe('A string with a length between [0-1024].'),
        'name?': type('string').describe('A string with a length between [1-128].'),
        'schema?': type('string').describe('A string with a length between [0-32768].'),
      }),
    )
    .output(UpdateModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteId: t.procedure
    .input(type({ apiId: 'string', routeId: 'string' }))
    .output(GetRouteResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteId: t.procedure
    .input(type({ apiId: 'string', routeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdRoutesRouteId: t.procedure
    .input(
      type({
        apiId: 'string',
        routeId: 'string',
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
    )
    .output(UpdateRouteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKey: t.procedure
    .input(type({ apiId: 'string', requestParameterKey: 'string', routeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
    .input(type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' }))
    .output(GetRouteResponseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
    .input(type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
    .input(
      type({
        apiId: 'string',
        routeId: 'string',
        routeResponseId: 'string',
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
    )
    .output(UpdateRouteResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKey: t.procedure
    .input(type({ apiId: 'string', routeKey: 'string', stageName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdStagesStageName: t.procedure
    .input(type({ apiId: 'string', stageName: 'string' }))
    .output(GetStageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageName: t.procedure
    .input(type({ apiId: 'string', stageName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdStagesStageName: t.procedure
    .input(
      type({
        apiId: 'string',
        stageName: 'string',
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
    )
    .output(UpdateStageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VpclinksVpcLinkId: t.procedure
    .input(type({ vpcLinkId: 'string' }))
    .output(GetVpcLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VpclinksVpcLinkId: t.procedure
    .input(type({ vpcLinkId: 'string' }))
    .output(DeleteVpcLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2VpclinksVpcLinkId: t.procedure
    .input(
      type({
        vpcLinkId: 'string',
        'name?': type('string').describe('A string with a length between [1-128].'),
      }),
    )
    .output(UpdateVpcLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdExportsSpecificationOutputType: t.procedure
    .input(
      type({
        apiId: 'string',
        'exportVersion?': 'string',
        'includeExtensions?': 'boolean',
        outputType: 'string',
        specification: 'string',
        'stageName?': 'string',
      }),
    )
    .output(ExportApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameCacheAuthorizers: t.procedure
    .input(type({ apiId: 'string', stageName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModelsModelIdTemplate: t.procedure
    .input(type({ apiId: 'string', modelId: 'string' }))
    .output(GetModelTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TagsResourceArn: t.procedure
    .input(type({ 'resource-arn': 'string' }))
    .output(GetTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TagsResourceArn: t.procedure
    .input(
      type({
        'resource-arn': 'string',
        'tags?': type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
          'Represents a collection of tags associated with the resource.',
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TagsResourceArnTagKeys: t.procedure
    .input(type({ 'resource-arn': 'string', tagKeys: type(StringSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
