import { t, type UnwrapSchema } from 'elysia'
import {
  ArnSchema,
  CorsHeaderListSchema,
  CorsMethodListSchema,
  CorsOriginListSchema,
  DomainNameConfigurationSchema,
  IntegerWithLengthBetweenMinus1And86400Schema,
  IntegrationParametersSchema,
  LoggingLevelSchema,
  ParameterConstraintsSchema,
  RouteSettingsSchema,
  StringWithLengthBetween0And2048Schema,
  StringWithLengthBetween0And32KSchema,
  StringWithLengthBetween1And1024Schema,
  StringWithLengthBetween1And128Schema,
  StringWithLengthBetween1And1600Schema,
  StringWithLengthBetween1And512Schema,
  StringWithLengthBetween1And64Schema,
  UriWithLengthBetween1And2048Schema,
  BooleanSchema,
  DoubleSchema,
  IntegerSchema,
  ListOfStringSchema,
  StringSchema,
} from '../../components/schemas'

export const V2Model = {
  GetApisQuery: t.Object({ maxResults: t.Optional(t.String()), nextToken: t.Optional(t.String()) }),
  GetApisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportApiQuery: t.Object({
    basepath: t.Optional(t.String()),
    failOnWarnings: t.Optional(t.Boolean()),
  }),
  ImportApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportApiBody: t.Object({
    body: t.String({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
  }),
  CreateApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApiBody: t.Object({
    apiKeySelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    corsConfiguration: t.Optional(
      t.Object(
        {
          AllowCredentials: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AllowHeaders: t.Optional(t.Intersect([CorsHeaderListSchema, t.Unknown()])),
          AllowMethods: t.Optional(t.Intersect([CorsMethodListSchema, t.Unknown()])),
          AllowOrigins: t.Optional(t.Intersect([CorsOriginListSchema, t.Unknown()])),
          ExposeHeaders: t.Optional(t.Intersect([CorsHeaderListSchema, t.Unknown()])),
          MaxAge: t.Optional(
            t.Intersect([IntegerWithLengthBetweenMinus1And86400Schema, t.Unknown()]),
          ),
        },
        {
          description:
            'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        },
      ),
    ),
    credentialsArn: t.Optional(
      t.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
    ),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    disableSchemaValidation: t.Optional(
      t.Boolean({
        description:
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
      }),
    ),
    disableExecuteApiEndpoint: t.Optional(
      t.Boolean({
        description:
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
      }),
    ),
    name: t.String({ description: 'A string with a length between [1-128].' }),
    protocolType: t.UnionEnum(['WEBSOCKET', 'HTTP'], {
      description: 'Represents a protocol type.',
      default: undefined,
    }),
    routeKey: t.Optional(
      t.String({
        description:
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      }),
    ),
    routeSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And1600Schema, {
        description: 'Represents a collection of tags associated with the resource.',
      }),
    ),
    target: t.Optional(
      t.String({ description: 'A string representation of a URI with a length between [1-2048].' }),
    ),
    version: t.Optional(t.String({ description: 'A string with a length between [1-64].' })),
  }),
  GetApiMappingsParams: t.Object({ domainName: t.String() }),
  GetApiMappingsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetApiMappingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApiMappingParams: t.Object({ domainName: t.String() }),
  CreateApiMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApiMappingBody: t.Object({
    apiId: t.String({ description: 'The identifier.' }),
    apiMappingKey: t.Optional(
      t.String({
        description:
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      }),
    ),
    stage: t.String({ description: 'A string with a length between [1-128].' }),
  }),
  GetAuthorizersParams: t.Object({ apiId: t.String() }),
  GetAuthorizersQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetAuthorizersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAuthorizerParams: t.Object({ apiId: t.String() }),
  CreateAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAuthorizerBody: t.Object({
    authorizerCredentialsArn: t.Optional(
      t.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
    ),
    authorizerPayloadFormatVersion: t.Optional(
      t.String({ description: 'A string with a length between [1-64].' }),
    ),
    authorizerResultTtlInSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 3600,
        description: 'An integer with a value between [0-3600].',
      }),
    ),
    authorizerType: t.UnionEnum(['REQUEST', 'JWT'], {
      description:
        'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
      default: undefined,
    }),
    authorizerUri: t.Optional(
      t.String({ description: 'A string representation of a URI with a length between [1-2048].' }),
    ),
    enableSimpleResponses: t.Optional(
      t.Boolean({
        description:
          'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
      }),
    ),
    identitySource: t.Array(StringSchema, {
      description:
        'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
    }),
    identityValidationExpression: t.Optional(
      t.String({ description: 'A string with a length between [0-1024].' }),
    ),
    jwtConfiguration: t.Optional(
      t.Object(
        {
          Audience: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          Issuer: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
        },
        {
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        },
      ),
    ),
    name: t.String({ description: 'A string with a length between [1-128].' }),
  }),
  GetDeploymentsParams: t.Object({ apiId: t.String() }),
  GetDeploymentsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetDeploymentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentParams: t.Object({ apiId: t.String() }),
  CreateDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentBody: t.Object({
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    stageName: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
  }),
  GetDomainNamesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetDomainNamesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainNameBody: t.Object({
    domainName: t.String({ description: 'A string with a length between [1-512].' }),
    domainNameConfigurations: t.Optional(
      t.Array(DomainNameConfigurationSchema, { description: 'The domain name configurations.' }),
    ),
    mutualTlsAuthentication: t.Optional(
      t.Object(
        {
          TruststoreUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
          TruststoreVersion: t.Optional(
            t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
          ),
        },
        { description: 'The mutual TLS authentication configuration for a custom domain name.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And1600Schema, {
        description: 'Represents a collection of tags associated with the resource.',
      }),
    ),
  }),
  GetIntegrationsParams: t.Object({ apiId: t.String() }),
  GetIntegrationsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetIntegrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationParams: t.Object({ apiId: t.String() }),
  CreateIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationBody: t.Object({
    connectionId: t.Optional(t.String({ description: 'A string with a length between [1-1024].' })),
    connectionType: t.Optional(
      t.UnionEnum(['INTERNET', 'VPC_LINK'], {
        description: 'Represents a connection type.',
        default: undefined,
      }),
    ),
    contentHandlingStrategy: t.Optional(
      t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
        description:
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        default: undefined,
      }),
    ),
    credentialsArn: t.Optional(
      t.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
    ),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    integrationMethod: t.Optional(
      t.String({ description: 'A string with a length between [1-64].' }),
    ),
    integrationSubtype: t.Optional(
      t.String({ description: 'A string with a length between [1-128].' }),
    ),
    integrationType: t.UnionEnum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'], {
      description: 'Represents an API method integration type.',
      default: undefined,
    }),
    integrationUri: t.Optional(
      t.String({ description: 'A string representation of a URI with a length between [1-2048].' }),
    ),
    passthroughBehavior: t.Optional(
      t.UnionEnum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'], {
        description:
          'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        default: undefined,
      }),
    ),
    payloadFormatVersion: t.Optional(
      t.String({ description: 'A string with a length between [1-64].' }),
    ),
    requestParameters: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And512Schema, {
        description:
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
      }),
    ),
    requestTemplates: t.Optional(
      t.Record(t.String(), StringWithLengthBetween0And32KSchema, {
        description:
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
      }),
    ),
    responseParameters: t.Optional(
      t.Record(t.String(), IntegrationParametersSchema, {
        description:
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
      }),
    ),
    templateSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    timeoutInMillis: t.Optional(
      t.Integer({
        minimum: 50,
        maximum: 30000,
        description: 'An integer with a value between [50-30000].',
      }),
    ),
    tlsConfig: t.Optional(
      t.Object(
        {
          ServerNameToVerify: t.Optional(
            t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()]),
          ),
        },
        {
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        },
      ),
    ),
  }),
  GetIntegrationResponsesParams: t.Object({ apiId: t.String(), integrationId: t.String() }),
  GetIntegrationResponsesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetIntegrationResponsesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationResponseParams: t.Object({ apiId: t.String(), integrationId: t.String() }),
  CreateIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationResponseBody: t.Object({
    contentHandlingStrategy: t.Optional(
      t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
        description:
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        default: undefined,
      }),
    ),
    integrationResponseKey: t.String({
      description:
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
    }),
    responseParameters: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And512Schema, {
        description:
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
      }),
    ),
    responseTemplates: t.Optional(
      t.Record(t.String(), StringWithLengthBetween0And32KSchema, {
        description:
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
      }),
    ),
    templateSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
  }),
  GetModelsParams: t.Object({ apiId: t.String() }),
  GetModelsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateModelParams: t.Object({ apiId: t.String() }),
  CreateModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateModelBody: t.Object({
    contentType: t.Optional(t.String({ description: 'A string with a length between [1-256].' })),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    name: t.String({ description: 'A string with a length between [1-128].' }),
    schema: t.String({ description: 'A string with a length between [0-32768].' }),
  }),
  GetRoutesParams: t.Object({ apiId: t.String() }),
  GetRoutesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRouteParams: t.Object({ apiId: t.String() }),
  CreateRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRouteBody: t.Object({
    apiKeyRequired: t.Optional(
      t.Boolean({
        description:
          'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
      }),
    ),
    authorizationScopes: t.Optional(
      t.Array(StringWithLengthBetween1And64Schema, {
        description:
          'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
      }),
    ),
    authorizationType: t.Optional(
      t.UnionEnum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'], {
        description:
          'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        default: undefined,
      }),
    ),
    authorizerId: t.Optional(t.String({ description: 'The identifier.' })),
    modelSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    operationName: t.Optional(t.String({ description: 'A string with a length between [1-64].' })),
    requestModels: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And128Schema, {
        description: 'The route models.',
      }),
    ),
    requestParameters: t.Optional(
      t.Record(t.String(), ParameterConstraintsSchema, { description: 'The route parameters.' }),
    ),
    routeKey: t.String({
      description:
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
    }),
    routeResponseSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    target: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
  }),
  GetRouteResponsesParams: t.Object({ apiId: t.String(), routeId: t.String() }),
  GetRouteResponsesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetRouteResponsesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRouteResponseParams: t.Object({ apiId: t.String(), routeId: t.String() }),
  CreateRouteResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRouteResponseBody: t.Object({
    modelSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    responseModels: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And128Schema, {
        description: 'The route models.',
      }),
    ),
    responseParameters: t.Optional(
      t.Record(t.String(), ParameterConstraintsSchema, { description: 'The route parameters.' }),
    ),
    routeResponseKey: t.String({
      description:
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
    }),
  }),
  GetStagesParams: t.Object({ apiId: t.String() }),
  GetStagesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetStagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStageParams: t.Object({ apiId: t.String() }),
  CreateStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStageBody: t.Object({
    accessLogSettings: t.Optional(
      t.Object(
        {
          DestinationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          Format: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
        },
        { description: 'Settings for logging access in a stage.' },
      ),
    ),
    autoDeploy: t.Optional(
      t.Boolean({
        description:
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
      }),
    ),
    clientCertificateId: t.Optional(t.String({ description: 'The identifier.' })),
    defaultRouteSettings: t.Optional(
      t.Object(
        {
          DataTraceEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          DetailedMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          LoggingLevel: t.Optional(t.Intersect([LoggingLevelSchema, t.Unknown()])),
          ThrottlingBurstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          ThrottlingRateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
        },
        { description: 'Represents a collection of route settings.' },
      ),
    ),
    deploymentId: t.Optional(t.String({ description: 'The identifier.' })),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    routeSettings: t.Optional(
      t.Record(t.String(), RouteSettingsSchema, { description: 'The route settings map.' }),
    ),
    stageName: t.String({ description: 'A string with a length between [1-128].' }),
    stageVariables: t.Optional(
      t.Record(t.String(), StringWithLengthBetween0And2048Schema, {
        description: 'The stage variable map.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And1600Schema, {
        description: 'Represents a collection of tags associated with the resource.',
      }),
    ),
  }),
  GetVpcLinksQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  GetVpcLinksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVpcLinkBody: t.Object({
    name: t.String({ description: 'A string with a length between [1-128].' }),
    securityGroupIds: t.Optional(
      t.Array(StringSchema, { description: 'A list of security group IDs for the VPC link.' }),
    ),
    subnetIds: t.Array(StringSchema, {
      description: 'A list of subnet IDs to include in the VPC link.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And1600Schema, {
        description: 'Represents a collection of tags associated with the resource.',
      }),
    ),
  }),
  DeleteAccessLogSettingsParams: t.Object({ apiId: t.String(), stageName: t.String() }),
  DeleteAccessLogSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetApiParams: t.Object({ apiId: t.String() }),
  GetApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReimportApiParams: t.Object({ apiId: t.String() }),
  ReimportApiQuery: t.Object({
    basepath: t.Optional(t.String()),
    failOnWarnings: t.Optional(t.Boolean()),
  }),
  ReimportApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReimportApiBody: t.Object({
    body: t.String({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
  }),
  DeleteApiParams: t.Object({ apiId: t.String() }),
  DeleteApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApiParams: t.Object({ apiId: t.String() }),
  UpdateApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApiBody: t.Object({
    apiKeySelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    corsConfiguration: t.Optional(
      t.Object(
        {
          AllowCredentials: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AllowHeaders: t.Optional(t.Intersect([CorsHeaderListSchema, t.Unknown()])),
          AllowMethods: t.Optional(t.Intersect([CorsMethodListSchema, t.Unknown()])),
          AllowOrigins: t.Optional(t.Intersect([CorsOriginListSchema, t.Unknown()])),
          ExposeHeaders: t.Optional(t.Intersect([CorsHeaderListSchema, t.Unknown()])),
          MaxAge: t.Optional(
            t.Intersect([IntegerWithLengthBetweenMinus1And86400Schema, t.Unknown()]),
          ),
        },
        {
          description:
            'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        },
      ),
    ),
    credentialsArn: t.Optional(
      t.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
    ),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    disableSchemaValidation: t.Optional(
      t.Boolean({
        description:
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
      }),
    ),
    disableExecuteApiEndpoint: t.Optional(
      t.Boolean({
        description:
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
      }),
    ),
    name: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
    routeKey: t.Optional(
      t.String({
        description:
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      }),
    ),
    routeSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    target: t.Optional(
      t.String({ description: 'A string representation of a URI with a length between [1-2048].' }),
    ),
    version: t.Optional(t.String({ description: 'A string with a length between [1-64].' })),
  }),
  GetApiMappingParams: t.Object({ apiMappingId: t.String(), domainName: t.String() }),
  GetApiMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteApiMappingParams: t.Object({ apiMappingId: t.String(), domainName: t.String() }),
  DeleteApiMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApiMappingParams: t.Object({ apiMappingId: t.String(), domainName: t.String() }),
  UpdateApiMappingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApiMappingBody: t.Object({
    apiId: t.String({ description: 'The identifier.' }),
    apiMappingKey: t.Optional(
      t.String({
        description:
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      }),
    ),
    stage: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
  }),
  GetAuthorizerParams: t.Object({ apiId: t.String(), authorizerId: t.String() }),
  GetAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAuthorizerParams: t.Object({ apiId: t.String(), authorizerId: t.String() }),
  DeleteAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuthorizerParams: t.Object({ apiId: t.String(), authorizerId: t.String() }),
  UpdateAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuthorizerBody: t.Object({
    authorizerCredentialsArn: t.Optional(
      t.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
    ),
    authorizerPayloadFormatVersion: t.Optional(
      t.String({ description: 'A string with a length between [1-64].' }),
    ),
    authorizerResultTtlInSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 3600,
        description: 'An integer with a value between [0-3600].',
      }),
    ),
    authorizerType: t.Optional(
      t.UnionEnum(['REQUEST', 'JWT'], {
        description:
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        default: undefined,
      }),
    ),
    authorizerUri: t.Optional(
      t.String({ description: 'A string representation of a URI with a length between [1-2048].' }),
    ),
    enableSimpleResponses: t.Optional(
      t.Boolean({
        description:
          'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
      }),
    ),
    identitySource: t.Optional(
      t.Array(StringSchema, {
        description:
          'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
      }),
    ),
    identityValidationExpression: t.Optional(
      t.String({ description: 'A string with a length between [0-1024].' }),
    ),
    jwtConfiguration: t.Optional(
      t.Object(
        {
          Audience: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          Issuer: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
        },
        {
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        },
      ),
    ),
    name: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
  }),
  DeleteCorsConfigurationParams: t.Object({ apiId: t.String() }),
  DeleteCorsConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDeploymentParams: t.Object({ apiId: t.String(), deploymentId: t.String() }),
  GetDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDeploymentParams: t.Object({ apiId: t.String(), deploymentId: t.String() }),
  DeleteDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeploymentParams: t.Object({ apiId: t.String(), deploymentId: t.String() }),
  UpdateDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeploymentBody: t.Object({
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
  }),
  GetDomainNameParams: t.Object({ domainName: t.String() }),
  GetDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDomainNameParams: t.Object({ domainName: t.String() }),
  DeleteDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainNameParams: t.Object({ domainName: t.String() }),
  UpdateDomainNameHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainNameBody: t.Object({
    domainNameConfigurations: t.Optional(
      t.Array(DomainNameConfigurationSchema, { description: 'The domain name configurations.' }),
    ),
    mutualTlsAuthentication: t.Optional(
      t.Object(
        {
          TruststoreUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
          TruststoreVersion: t.Optional(
            t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
          ),
        },
        { description: 'The mutual TLS authentication configuration for a custom domain name.' },
      ),
    ),
  }),
  GetIntegrationParams: t.Object({ apiId: t.String(), integrationId: t.String() }),
  GetIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteIntegrationParams: t.Object({ apiId: t.String(), integrationId: t.String() }),
  DeleteIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationParams: t.Object({ apiId: t.String(), integrationId: t.String() }),
  UpdateIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationBody: t.Object({
    connectionId: t.Optional(t.String({ description: 'A string with a length between [1-1024].' })),
    connectionType: t.Optional(
      t.UnionEnum(['INTERNET', 'VPC_LINK'], {
        description: 'Represents a connection type.',
        default: undefined,
      }),
    ),
    contentHandlingStrategy: t.Optional(
      t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
        description:
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        default: undefined,
      }),
    ),
    credentialsArn: t.Optional(
      t.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
    ),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    integrationMethod: t.Optional(
      t.String({ description: 'A string with a length between [1-64].' }),
    ),
    integrationSubtype: t.Optional(
      t.String({ description: 'A string with a length between [1-128].' }),
    ),
    integrationType: t.Optional(
      t.UnionEnum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'], {
        description: 'Represents an API method integration type.',
        default: undefined,
      }),
    ),
    integrationUri: t.Optional(
      t.String({ description: 'A string representation of a URI with a length between [1-2048].' }),
    ),
    passthroughBehavior: t.Optional(
      t.UnionEnum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'], {
        description:
          'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        default: undefined,
      }),
    ),
    payloadFormatVersion: t.Optional(
      t.String({ description: 'A string with a length between [1-64].' }),
    ),
    requestParameters: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And512Schema, {
        description:
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
      }),
    ),
    requestTemplates: t.Optional(
      t.Record(t.String(), StringWithLengthBetween0And32KSchema, {
        description:
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
      }),
    ),
    responseParameters: t.Optional(
      t.Record(t.String(), IntegrationParametersSchema, {
        description:
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
      }),
    ),
    templateSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    timeoutInMillis: t.Optional(
      t.Integer({
        minimum: 50,
        maximum: 30000,
        description: 'An integer with a value between [50-30000].',
      }),
    ),
    tlsConfig: t.Optional(
      t.Object(
        {
          ServerNameToVerify: t.Optional(
            t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()]),
          ),
        },
        {
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        },
      ),
    ),
  }),
  GetIntegrationResponseParams: t.Object({
    apiId: t.String(),
    integrationId: t.String(),
    integrationResponseId: t.String(),
  }),
  GetIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteIntegrationResponseParams: t.Object({
    apiId: t.String(),
    integrationId: t.String(),
    integrationResponseId: t.String(),
  }),
  DeleteIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationResponseParams: t.Object({
    apiId: t.String(),
    integrationId: t.String(),
    integrationResponseId: t.String(),
  }),
  UpdateIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationResponseBody: t.Object({
    contentHandlingStrategy: t.Optional(
      t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
        description:
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        default: undefined,
      }),
    ),
    integrationResponseKey: t.Optional(
      t.String({
        description:
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      }),
    ),
    responseParameters: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And512Schema, {
        description:
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
      }),
    ),
    responseTemplates: t.Optional(
      t.Record(t.String(), StringWithLengthBetween0And32KSchema, {
        description:
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
      }),
    ),
    templateSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
  }),
  GetModelParams: t.Object({ apiId: t.String(), modelId: t.String() }),
  GetModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteModelParams: t.Object({ apiId: t.String(), modelId: t.String() }),
  DeleteModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateModelParams: t.Object({ apiId: t.String(), modelId: t.String() }),
  UpdateModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateModelBody: t.Object({
    contentType: t.Optional(t.String({ description: 'A string with a length between [1-256].' })),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    name: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
    schema: t.Optional(t.String({ description: 'A string with a length between [0-32768].' })),
  }),
  GetRouteParams: t.Object({ apiId: t.String(), routeId: t.String() }),
  GetRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRouteParams: t.Object({ apiId: t.String(), routeId: t.String() }),
  DeleteRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteParams: t.Object({ apiId: t.String(), routeId: t.String() }),
  UpdateRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteBody: t.Object({
    apiKeyRequired: t.Optional(
      t.Boolean({
        description:
          'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
      }),
    ),
    authorizationScopes: t.Optional(
      t.Array(StringWithLengthBetween1And64Schema, {
        description:
          'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
      }),
    ),
    authorizationType: t.Optional(
      t.UnionEnum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'], {
        description:
          'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        default: undefined,
      }),
    ),
    authorizerId: t.Optional(t.String({ description: 'The identifier.' })),
    modelSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    operationName: t.Optional(t.String({ description: 'A string with a length between [1-64].' })),
    requestModels: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And128Schema, {
        description: 'The route models.',
      }),
    ),
    requestParameters: t.Optional(
      t.Record(t.String(), ParameterConstraintsSchema, { description: 'The route parameters.' }),
    ),
    routeKey: t.Optional(
      t.String({
        description:
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      }),
    ),
    routeResponseSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    target: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
  }),
  DeleteRouteRequestParameterParams: t.Object({
    apiId: t.String(),
    requestParameterKey: t.String(),
    routeId: t.String(),
  }),
  DeleteRouteRequestParameterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRouteResponseParams: t.Object({
    apiId: t.String(),
    routeId: t.String(),
    routeResponseId: t.String(),
  }),
  GetRouteResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRouteResponseParams: t.Object({
    apiId: t.String(),
    routeId: t.String(),
    routeResponseId: t.String(),
  }),
  DeleteRouteResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteResponseParams: t.Object({
    apiId: t.String(),
    routeId: t.String(),
    routeResponseId: t.String(),
  }),
  UpdateRouteResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteResponseBody: t.Object({
    modelSelectionExpression: t.Optional(
      t.String({
        description:
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
      }),
    ),
    responseModels: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And128Schema, {
        description: 'The route models.',
      }),
    ),
    responseParameters: t.Optional(
      t.Record(t.String(), ParameterConstraintsSchema, { description: 'The route parameters.' }),
    ),
    routeResponseKey: t.Optional(
      t.String({
        description:
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      }),
    ),
  }),
  DeleteRouteSettingsParams: t.Object({
    apiId: t.String(),
    routeKey: t.String(),
    stageName: t.String(),
  }),
  DeleteRouteSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetStageParams: t.Object({ apiId: t.String(), stageName: t.String() }),
  GetStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStageParams: t.Object({ apiId: t.String(), stageName: t.String() }),
  DeleteStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStageParams: t.Object({ apiId: t.String(), stageName: t.String() }),
  UpdateStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStageBody: t.Object({
    accessLogSettings: t.Optional(
      t.Object(
        {
          DestinationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          Format: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
        },
        { description: 'Settings for logging access in a stage.' },
      ),
    ),
    autoDeploy: t.Optional(
      t.Boolean({
        description:
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
      }),
    ),
    clientCertificateId: t.Optional(t.String({ description: 'The identifier.' })),
    defaultRouteSettings: t.Optional(
      t.Object(
        {
          DataTraceEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          DetailedMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          LoggingLevel: t.Optional(t.Intersect([LoggingLevelSchema, t.Unknown()])),
          ThrottlingBurstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          ThrottlingRateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
        },
        { description: 'Represents a collection of route settings.' },
      ),
    ),
    deploymentId: t.Optional(t.String({ description: 'The identifier.' })),
    description: t.Optional(t.String({ description: 'A string with a length between [0-1024].' })),
    routeSettings: t.Optional(
      t.Record(t.String(), RouteSettingsSchema, { description: 'The route settings map.' }),
    ),
    stageVariables: t.Optional(
      t.Record(t.String(), StringWithLengthBetween0And2048Schema, {
        description: 'The stage variable map.',
      }),
    ),
  }),
  GetVpcLinkParams: t.Object({ vpcLinkId: t.String() }),
  GetVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVpcLinkParams: t.Object({ vpcLinkId: t.String() }),
  DeleteVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVpcLinkParams: t.Object({ vpcLinkId: t.String() }),
  UpdateVpcLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVpcLinkBody: t.Object({
    name: t.Optional(t.String({ description: 'A string with a length between [1-128].' })),
  }),
  ResetAuthorizersCacheParams: t.Object({ apiId: t.String(), stageName: t.String() }),
  ResetAuthorizersCacheHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetModelTemplateParams: t.Object({ apiId: t.String(), modelId: t.String() }),
  GetModelTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTagsParams: t.Object({ 'resource-arn': t.String() }),
  GetTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceParams: t.Object({ 'resource-arn': t.String() }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    tags: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And1600Schema, {
        description: 'Represents a collection of tags associated with the resource.',
      }),
    ),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
