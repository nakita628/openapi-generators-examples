import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const IdSchema = type('string').describe('The identifier.')

export type Id = typeof IdSchema.infer

export const SelectionExpressionSchema = type('string').describe(
  'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
)

export type SelectionExpression = typeof SelectionExpressionSchema.infer

export const CorsHeaderListSchema = type(StringSchema)
  .array()
  .describe('Represents a collection of allowed headers. Supported only for HTTP APIs.')

export type CorsHeaderList = typeof CorsHeaderListSchema.infer

export const StringWithLengthBetween1And64Schema = type('string').describe(
  'A string with a length between [1-64].',
)

export type StringWithLengthBetween1And64 = typeof StringWithLengthBetween1And64Schema.infer

export const CorsMethodListSchema = type(StringWithLengthBetween1And64Schema)
  .array()
  .describe('Represents a collection of methods. Supported only for HTTP APIs.')

export type CorsMethodList = typeof CorsMethodListSchema.infer

export const CorsOriginListSchema = type(StringSchema)
  .array()
  .describe('Represents a collection of origins. Supported only for HTTP APIs.')

export type CorsOriginList = typeof CorsOriginListSchema.infer

export const IntegerWithLengthBetweenMinus1And86400Schema = type(
  'number.integer >= -1 & number.integer <= 86400',
).describe('An integer with a value between -1 and 86400. Supported only for HTTP APIs.')

export type IntegerWithLengthBetweenMinus1And86400 =
  typeof IntegerWithLengthBetweenMinus1And86400Schema.infer

export const CorsSchema = type({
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
)

export type Cors = typeof CorsSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const StringWithLengthBetween0And1024Schema = type('string').describe(
  'A string with a length between [0-1024].',
)

export type StringWithLengthBetween0And1024 = typeof StringWithLengthBetween0And1024Schema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const StringWithLengthBetween1And128Schema = type('string').describe(
  'A string with a length between [1-128].',
)

export type StringWithLengthBetween1And128 = typeof StringWithLengthBetween1And128Schema.infer

export const ProtocolTypeSchema = type("'WEBSOCKET' | 'HTTP'").describe(
  'Represents a protocol type.',
)

export type ProtocolType = typeof ProtocolTypeSchema.infer

export const StringWithLengthBetween1And1600Schema = type('string').describe(
  'A string with a length between [0-1600].',
)

export type StringWithLengthBetween1And1600 = typeof StringWithLengthBetween1And1600Schema.infer

export const TagsSchema = type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
  'Represents a collection of tags associated with the resource.',
)

export type Tags = typeof TagsSchema.infer

export const CreateApiResponseSchema = type({
  'ApiEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
    ),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
    ),
  ),
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API ID.')),
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe('A CORS configuration. Supported only for HTTP APIs.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the API was created.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  'ImportInfo?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  'ProtocolType?': type(ProtocolTypeSchema).and(type('unknown').describe('The API protocol.')),
  'RouteSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('A collection of tags associated with the API.'),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
  'Warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The warning messages reported when failonwarnings is turned on during API import.',
    ),
  ),
})

export type CreateApiResponse = typeof CreateApiResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const SelectionKeySchema = type('string').describe(
  'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
)

export type SelectionKey = typeof SelectionKeySchema.infer

export const CreateApiMappingResponseSchema = type({
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API identifier.')),
  'ApiMappingId?': type(IdSchema).and(type('unknown').describe('The API mapping identifier.')),
  'ApiMappingKey?': type(SelectionKeySchema).and(type('unknown').describe('The API mapping key.')),
  'Stage?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The API stage.'),
  ),
})

export type CreateApiMappingResponse = typeof CreateApiMappingResponseSchema.infer

export const ArnSchema = type('string').describe('Represents an Amazon Resource Name (ARN).')

export type Arn = typeof ArnSchema.infer

export const IntegerWithLengthBetween0And3600Schema = type(
  'number.integer >= 0 & number.integer <= 3600',
).describe('An integer with a value between [0-3600].')

export type IntegerWithLengthBetween0And3600 = typeof IntegerWithLengthBetween0And3600Schema.infer

export const AuthorizerTypeSchema = type("'REQUEST' | 'JWT'").describe(
  'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
)

export type AuthorizerType = typeof AuthorizerTypeSchema.infer

export const UriWithLengthBetween1And2048Schema = type('string').describe(
  'A string representation of a URI with a length between [1-2048].',
)

export type UriWithLengthBetween1And2048 = typeof UriWithLengthBetween1And2048Schema.infer

export const IdentitySourceListSchema = type(StringSchema)
  .array()
  .describe(
    'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
  )

export type IdentitySourceList = typeof IdentitySourceListSchema.infer

export const JWTConfigurationSchema = type({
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
)

export type JWTConfiguration = typeof JWTConfigurationSchema.infer

export const CreateAuthorizerResponseSchema = type({
  'AuthorizerCredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(type('unknown').describe('The authorizer identifier.')),
  'AuthorizerPayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
    ),
  ),
  'AuthorizerResultTtlInSeconds?': type(IntegerWithLengthBetween0And3600Schema).and(
    type('unknown').describe(
      'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
    ),
  ),
  'AuthorizerType?': type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
    ),
  ),
  'AuthorizerUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
    ),
  ),
  'EnableSimpleResponses?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
    ),
  ),
  'IdentitySource?': type(IdentitySourceListSchema).and(
    type('unknown').describe(
      '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
    ),
  ),
  'IdentityValidationExpression?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The validation expression does not apply to the REQUEST authorizer.'),
  ),
  'JwtConfiguration?': type(JWTConfigurationSchema).and(
    type('unknown').describe(
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the authorizer.'),
  ),
})

export type CreateAuthorizerResponse = typeof CreateAuthorizerResponseSchema.infer

export const DeploymentStatusSchema = type("'PENDING' | 'FAILED' | 'DEPLOYED'").describe(
  'Represents a deployment status.',
)

export type DeploymentStatus = typeof DeploymentStatusSchema.infer

export const CreateDeploymentResponseSchema = type({
  'AutoDeployed?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether a deployment was automatically released.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time when the Deployment resource was created.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe('The identifier for the deployment.'),
  ),
  'DeploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
  ),
  'DeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe('May contain additional feedback on the status of an API deployment.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the deployment.'),
  ),
})

export type CreateDeploymentResponse = typeof CreateDeploymentResponseSchema.infer

export const StringWithLengthBetween1And512Schema = type('string').describe(
  'A string with a length between [1-512].',
)

export type StringWithLengthBetween1And512 = typeof StringWithLengthBetween1And512Schema.infer

export const DomainNameStatusSchema = type(
  "'AVAILABLE' | 'UPDATING' | 'PENDING_CERTIFICATE_REIMPORT' | 'PENDING_OWNERSHIP_VERIFICATION'",
).describe(
  'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
)

export type DomainNameStatus = typeof DomainNameStatusSchema.infer

export const EndpointTypeSchema = type("'REGIONAL' | 'EDGE'").describe(
  'Represents an endpoint type.',
)

export type EndpointType = typeof EndpointTypeSchema.infer

export const SecurityPolicySchema = type("'TLS_1_0' | 'TLS_1_2'").describe(
  'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
)

export type SecurityPolicy = typeof SecurityPolicySchema.infer

export const DomainNameConfigurationSchema = type({
  'ApiGatewayDomainName?': type(StringSchema).and(
    type('unknown').describe('A domain name for the API.'),
  ),
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      'An AWS-managed certificate that will be used by the edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
    ),
  ),
  'CertificateName?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'The user-friendly name of the certificate that will be used by the edge-optimized endpoint for this domain name.',
    ),
  ),
  'CertificateUploadDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
    ),
  ),
  'DomainNameStatus?': type(DomainNameStatusSchema).and(
    type('unknown').describe(
      'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
    ),
  ),
  'DomainNameStatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'An optional text message containing detailed information about status of the domain name migration.',
    ),
  ),
  'EndpointType?': type(EndpointTypeSchema).and(type('unknown').describe('The endpoint type.')),
  'HostedZoneId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Route 53 Hosted Zone ID of the endpoint.'),
  ),
  'SecurityPolicy?': type(SecurityPolicySchema).and(
    type('unknown').describe(
      'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
    ),
  ),
  'OwnershipVerificationCertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn',
    ),
  ),
}).describe('The domain name configuration.')

export type DomainNameConfiguration = typeof DomainNameConfigurationSchema.infer

export const DomainNameConfigurationsSchema = type(DomainNameConfigurationSchema)
  .array()
  .describe('The domain name configurations.')

export type DomainNameConfigurations = typeof DomainNameConfigurationsSchema.infer

export const MutualTlsAuthenticationSchema = type({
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
  'TruststoreWarnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of warnings that API Gateway returns while processing your truststore. Invalid certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able to access your API. To resolve warnings, upload a new truststore to S3, and then update you domain name to use the new version.',
    ),
  ),
})

export type MutualTlsAuthentication = typeof MutualTlsAuthenticationSchema.infer

export const CreateDomainNameResponseSchema = type({
  'ApiMappingSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The API mapping selection expression.'),
  ),
  'DomainName?': type(StringWithLengthBetween1And512Schema).and(
    type('unknown').describe('The name of the DomainName resource.'),
  ),
  'DomainNameConfigurations?': type(DomainNameConfigurationsSchema).and(
    type('unknown').describe('The domain name configurations.'),
  ),
  'MutualTlsAuthentication?': type(MutualTlsAuthenticationSchema).and(
    type('unknown').describe(
      'The mutual TLS authentication configuration for a custom domain name.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The collection of tags associated with a domain name.'),
  ),
})

export type CreateDomainNameResponse = typeof CreateDomainNameResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const StringWithLengthBetween1And1024Schema = type('string').describe(
  'A string with a length between [1-1024].',
)

export type StringWithLengthBetween1And1024 = typeof StringWithLengthBetween1And1024Schema.infer

export const ConnectionTypeSchema = type("'INTERNET' | 'VPC_LINK'").describe(
  'Represents a connection type.',
)

export type ConnectionType = typeof ConnectionTypeSchema.infer

export const ContentHandlingStrategySchema = type(
  "'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'",
).describe(
  'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
)

export type ContentHandlingStrategy = typeof ContentHandlingStrategySchema.infer

export const IntegrationTypeSchema = type(
  "'AWS' | 'HTTP' | 'MOCK' | 'HTTP_PROXY' | 'AWS_PROXY'",
).describe('Represents an API method integration type.')

export type IntegrationType = typeof IntegrationTypeSchema.infer

export const PassthroughBehaviorSchema = type(
  "'WHEN_NO_MATCH' | 'NEVER' | 'WHEN_NO_TEMPLATES'",
).describe(
  'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
)

export type PassthroughBehavior = typeof PassthroughBehaviorSchema.infer

export const IntegrationParametersSchema = type({
  '[string]': StringWithLengthBetween1And512Schema,
}).describe(
  '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
)

export type IntegrationParameters = typeof IntegrationParametersSchema.infer

export const StringWithLengthBetween0And32KSchema = type('string').describe(
  'A string with a length between [0-32768].',
)

export type StringWithLengthBetween0And32K = typeof StringWithLengthBetween0And32KSchema.infer

export const TemplateMapSchema = type({
  '[string]': StringWithLengthBetween0And32KSchema,
}).describe(
  'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
)

export type TemplateMap = typeof TemplateMapSchema.infer

export const ResponseParametersSchema = type({ '[string]': IntegrationParametersSchema }).describe(
  'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
)

export type ResponseParameters = typeof ResponseParametersSchema.infer

export const IntegerWithLengthBetween50And30000Schema = type(
  'number.integer >= 50 & number.integer <= 30000',
).describe('An integer with a value between [50-30000].')

export type IntegerWithLengthBetween50And30000 =
  typeof IntegerWithLengthBetween50And30000Schema.infer

export const TlsConfigSchema = type({
  'ServerNameToVerify?': type(StringWithLengthBetween1And512Schema).and(
    type('unknown').describe(
      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
    ),
  ),
}).describe(
  'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
)

export type TlsConfig = typeof TlsConfigSchema.infer

export const CreateIntegrationResultSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
    ),
  ),
  'ConnectionId?': type(StringWithLengthBetween1And1024Schema).and(
    type('unknown').describe(
      'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
    ),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
    ),
  ),
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('Represents the description of an integration.'),
  ),
  'IntegrationId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of an integration.'),
  ),
  'IntegrationMethod?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe("Specifies the integration's HTTP method type."),
  ),
  'IntegrationResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
    ),
  ),
  'IntegrationSubtype?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
    ),
  ),
  'IntegrationType?': type(IntegrationTypeSchema).and(
    type('unknown').describe(
      '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
    ),
  ),
  'IntegrationUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
    ),
  ),
  'PassthroughBehavior?': type(PassthroughBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
    ),
  ),
  'PayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
    ),
  ),
  'RequestParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
    ),
  ),
  'RequestTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseParameters?': type(ResponseParametersSchema).and(
    type('unknown').describe(
      'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The template selection expression for the integration. Supported only for WebSocket APIs.',
    ),
  ),
  'TimeoutInMillis?': type(IntegerWithLengthBetween50And30000Schema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
    ),
  ),
  'TlsConfig?': type(TlsConfigSchema).and(
    type('unknown').describe(
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
    ),
  ),
})

export type CreateIntegrationResult = typeof CreateIntegrationResultSchema.infer

export const CreateIntegrationResponseResponseSchema = type({
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'IntegrationResponseId?': type(IdSchema).and(
    type('unknown').describe('The integration response ID.'),
  ),
  'IntegrationResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The integration response key.'),
  ),
  'ResponseParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
    ),
  ),
  'ResponseTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The template selection expressions for the integration response.'),
  ),
})

export type CreateIntegrationResponseResponse = typeof CreateIntegrationResponseResponseSchema.infer

export const StringWithLengthBetween1And256Schema = type('string').describe(
  'A string with a length between [1-256].',
)

export type StringWithLengthBetween1And256 = typeof StringWithLengthBetween1And256Schema.infer

export const CreateModelResponseSchema = type({
  'ContentType?': type(StringWithLengthBetween1And256Schema).and(
    type('unknown').describe('The content-type for the model, for example, "application/json".'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the model.'),
  ),
  'ModelId?': type(IdSchema).and(type('unknown').describe('The model identifier.')),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the model. Must be alphanumeric.'),
  ),
  'Schema?': type(StringWithLengthBetween0And32KSchema).and(
    type('unknown').describe(
      'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
    ),
  ),
})

export type CreateModelResponse = typeof CreateModelResponseSchema.infer

export const AuthorizationScopesSchema = type(StringWithLengthBetween1And64Schema)
  .array()
  .describe(
    'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
  )

export type AuthorizationScopes = typeof AuthorizationScopesSchema.infer

export const AuthorizationTypeSchema = type("'NONE' | 'AWS_IAM' | 'CUSTOM' | 'JWT'").describe(
  'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
)

export type AuthorizationType = typeof AuthorizationTypeSchema.infer

export const RouteModelsSchema = type({
  '[string]': StringWithLengthBetween1And128Schema,
}).describe('The route models.')

export type RouteModels = typeof RouteModelsSchema.infer

export const ParameterConstraintsSchema = type({
  'Required?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not the parameter is required.'),
  ),
}).describe(
  'Validation constraints imposed on parameters of a request (path, query string, headers).',
)

export type ParameterConstraints = typeof ParameterConstraintsSchema.infer

export const RouteParametersSchema = type({ '[string]': ParameterConstraintsSchema }).describe(
  'The route parameters.',
)

export type RouteParameters = typeof RouteParametersSchema.infer

export const CreateRouteResultSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
    ),
  ),
  'ApiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
    ),
  ),
  'AuthorizationScopes?': type(AuthorizationScopesSchema).and(
    type('unknown').describe(
      'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
    ),
  ),
  'AuthorizationType?': type(AuthorizationTypeSchema).and(
    type('unknown').describe(
      'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
    ),
  ),
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'OperationName?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('The operation name for the route.'),
  ),
  'RequestModels?': type(RouteModelsSchema).and(
    type('unknown').describe(
      'The request models for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RequestParameters?': type(RouteParametersSchema).and(
    type('unknown').describe(
      'The request parameters for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RouteId?': type(IdSchema).and(type('unknown').describe('The route ID.')),
  'RouteKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The route key for the route.'),
  ),
  'RouteResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route response selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'Target?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The target for the route.'),
  ),
})

export type CreateRouteResult = typeof CreateRouteResultSchema.infer

export const CreateRouteResponseResponseSchema = type({
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseModels?': type(RouteModelsSchema).and(
    type('unknown').describe('Represents the response models of a route response.'),
  ),
  'ResponseParameters?': type(RouteParametersSchema).and(
    type('unknown').describe('Represents the response parameters of a route response.'),
  ),
  'RouteResponseId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of a route response.'),
  ),
  'RouteResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('Represents the route response key of a route response.'),
  ),
})

export type CreateRouteResponseResponse = typeof CreateRouteResponseResponseSchema.infer

export const AccessLogSettingsSchema = type({
  'DestinationArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the CloudWatch Logs log group to receive access logs.'),
  ),
  'Format?': type(StringWithLengthBetween1And1024Schema).and(
    type('unknown').describe(
      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
    ),
  ),
}).describe('Settings for logging access in a stage.')

export type AccessLogSettings = typeof AccessLogSettingsSchema.infer

export const LoggingLevelSchema = type("'ERROR' | 'INFO' | 'OFF'").describe('The logging level.')

export type LoggingLevel = typeof LoggingLevelSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const RouteSettingsSchema = type({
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
}).describe('Represents a collection of route settings.')

export type RouteSettings = typeof RouteSettingsSchema.infer

export const RouteSettingsMapSchema = type({ '[string]': RouteSettingsSchema }).describe(
  'The route settings map.',
)

export type RouteSettingsMap = typeof RouteSettingsMapSchema.infer

export const StringWithLengthBetween0And2048Schema = type('string').describe(
  'A string with a length between [0-2048].',
)

export type StringWithLengthBetween0And2048 = typeof StringWithLengthBetween0And2048Schema.infer

export const StageVariablesMapSchema = type({
  '[string]': StringWithLengthBetween0And2048Schema,
}).describe('The stage variable map.')

export type StageVariablesMap = typeof StageVariablesMapSchema.infer

export const CreateStageResponseSchema = type({
  'AccessLogSettings?': type(AccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access in this stage.'),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
    ),
  ),
  'AutoDeploy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
    ),
  ),
  'ClientCertificateId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
    ),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was created.'),
  ),
  'DefaultRouteSettings?': type(RouteSettingsSchema).and(
    type('unknown').describe('Default route settings for the stage.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe(
      "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the stage.'),
  ),
  'LastDeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
    ),
  ),
  'LastUpdatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was last updated.'),
  ),
  'RouteSettings?': type(RouteSettingsMapSchema).and(
    type('unknown').describe('Route settings for the stage, by routeKey.'),
  ),
  'StageName?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the stage.'),
  ),
  'StageVariables?': type(StageVariablesMapSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
})

export type CreateStageResponse = typeof CreateStageResponseSchema.infer

export const SecurityGroupIdListSchema = type(StringSchema)
  .array()
  .describe('A list of security group IDs for the VPC link.')

export type SecurityGroupIdList = typeof SecurityGroupIdListSchema.infer

export const SubnetIdListSchema = type(StringSchema)
  .array()
  .describe('A list of subnet IDs to include in the VPC link.')

export type SubnetIdList = typeof SubnetIdListSchema.infer

export const VpcLinkStatusSchema = type(
  "'PENDING' | 'AVAILABLE' | 'DELETING' | 'FAILED' | 'INACTIVE'",
).describe('The status of the VPC link.')

export type VpcLinkStatus = typeof VpcLinkStatusSchema.infer

export const VpcLinkVersionSchema = type("'V2'").describe('The version of the VPC link.')

export type VpcLinkVersion = typeof VpcLinkVersionSchema.infer

export const CreateVpcLinkResponseSchema = type({
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the VPC link was created.'),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the VPC link.'),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdListSchema).and(
    type('unknown').describe('A list of security group IDs for the VPC link.'),
  ),
  'SubnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe('A list of subnet IDs to include in the VPC link.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags for the VPC link.')),
  'VpcLinkId?': type(IdSchema).and(type('unknown').describe('The ID of the VPC link.')),
  'VpcLinkStatus?': type(VpcLinkStatusSchema).and(
    type('unknown').describe('The status of the VPC link.'),
  ),
  'VpcLinkStatusMessage?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('A message summarizing the cause of the status of the VPC link.'),
  ),
  'VpcLinkVersion?': type(VpcLinkVersionSchema).and(
    type('unknown').describe('The version of the VPC link.'),
  ),
})

export type CreateVpcLinkResponse = typeof CreateVpcLinkResponseSchema.infer

export const DeleteVpcLinkResponseSchema = type({})

export type DeleteVpcLinkResponse = typeof DeleteVpcLinkResponseSchema.infer

export const ExportedApiSchema = type('string').describe(
  'Represents an exported definition of an API in a particular output format, for example, YAML. The API is serialized to the requested specification, for example, OpenAPI 3.0.',
)

export type ExportedApi = typeof ExportedApiSchema.infer

export const ExportApiResponseSchema = type({ 'body?': ExportedApiSchema })

export type ExportApiResponse = typeof ExportApiResponseSchema.infer

export const GetApiResponseSchema = type({
  'ApiEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
    ),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
    ),
  ),
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API ID.')),
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe('A CORS configuration. Supported only for HTTP APIs.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the API was created.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  'ImportInfo?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  'ProtocolType?': type(ProtocolTypeSchema).and(type('unknown').describe('The API protocol.')),
  'RouteSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('A collection of tags associated with the API.'),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
  'Warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The warning messages reported when failonwarnings is turned on during API import.',
    ),
  ),
})

export type GetApiResponse = typeof GetApiResponseSchema.infer

export const GetApiMappingResponseSchema = type({
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API identifier.')),
  'ApiMappingId?': type(IdSchema).and(type('unknown').describe('The API mapping identifier.')),
  'ApiMappingKey?': type(SelectionKeySchema).and(type('unknown').describe('The API mapping key.')),
  'Stage?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The API stage.'),
  ),
})

export type GetApiMappingResponse = typeof GetApiMappingResponseSchema.infer

export const ApiMappingSchema = type({
  ApiId: type(IdSchema).and(type('unknown').describe('The API identifier.')),
  'ApiMappingId?': type(IdSchema).and(type('unknown').describe('The API mapping identifier.')),
  'ApiMappingKey?': type(SelectionKeySchema).and(type('unknown').describe('The API mapping key.')),
  Stage: type(StringWithLengthBetween1And128Schema).and(type('unknown').describe('The API stage.')),
}).describe('Represents an API mapping.')

export type ApiMapping = typeof ApiMappingSchema.infer

export const ListOfApiMappingSchema = type(ApiMappingSchema).array()

export type ListOfApiMapping = typeof ListOfApiMappingSchema.infer

export const NextTokenSchema = type('string').describe(
  'The next page of elements from this collection. Not valid for the last element of the collection.',
)

export type NextToken = typeof NextTokenSchema.infer

export const GetApiMappingsResponseSchema = type({
  'Items?': type(ListOfApiMappingSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetApiMappingsResponse = typeof GetApiMappingsResponseSchema.infer

export const ApiSchema = type({
  'ApiEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
    ),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
    ),
  ),
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API ID.')),
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe('A CORS configuration. Supported only for HTTP APIs.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the API was created.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  'ImportInfo?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
    ),
  ),
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  ProtocolType: type(ProtocolTypeSchema).and(type('unknown').describe('The API protocol.')),
  RouteSelectionExpression: type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('A collection of tags associated with the API.'),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
  'Warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The warning messages reported when failonwarnings is turned on during API import.',
    ),
  ),
}).describe('Represents an API.')

export type Api = typeof ApiSchema.infer

export const ListOfApiSchema = type(ApiSchema).array()

export type ListOfApi = typeof ListOfApiSchema.infer

export const GetApisResponseSchema = type({
  'Items?': type(ListOfApiSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetApisResponse = typeof GetApisResponseSchema.infer

export const GetAuthorizerResponseSchema = type({
  'AuthorizerCredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(type('unknown').describe('The authorizer identifier.')),
  'AuthorizerPayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
    ),
  ),
  'AuthorizerResultTtlInSeconds?': type(IntegerWithLengthBetween0And3600Schema).and(
    type('unknown').describe(
      'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
    ),
  ),
  'AuthorizerType?': type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
    ),
  ),
  'AuthorizerUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
    ),
  ),
  'EnableSimpleResponses?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
    ),
  ),
  'IdentitySource?': type(IdentitySourceListSchema).and(
    type('unknown').describe(
      '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
    ),
  ),
  'IdentityValidationExpression?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The validation expression does not apply to the REQUEST authorizer.'),
  ),
  'JwtConfiguration?': type(JWTConfigurationSchema).and(
    type('unknown').describe(
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the authorizer.'),
  ),
})

export type GetAuthorizerResponse = typeof GetAuthorizerResponseSchema.infer

export const AuthorizerSchema = type({
  'AuthorizerCredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(type('unknown').describe('The authorizer identifier.')),
  'AuthorizerPayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
    ),
  ),
  'AuthorizerResultTtlInSeconds?': type(IntegerWithLengthBetween0And3600Schema).and(
    type('unknown').describe(
      'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
    ),
  ),
  'AuthorizerType?': type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
    ),
  ),
  'AuthorizerUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
    ),
  ),
  'EnableSimpleResponses?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
    ),
  ),
  'IdentitySource?': type(IdentitySourceListSchema).and(
    type('unknown').describe(
      '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
    ),
  ),
  'IdentityValidationExpression?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The validation expression does not apply to the REQUEST authorizer.'),
  ),
  'JwtConfiguration?': type(JWTConfigurationSchema).and(
    type('unknown').describe(
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
    ),
  ),
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the authorizer.'),
  ),
}).describe('Represents an authorizer.')

export type Authorizer = typeof AuthorizerSchema.infer

export const ListOfAuthorizerSchema = type(AuthorizerSchema).array()

export type ListOfAuthorizer = typeof ListOfAuthorizerSchema.infer

export const GetAuthorizersResponseSchema = type({
  'Items?': type(ListOfAuthorizerSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetAuthorizersResponse = typeof GetAuthorizersResponseSchema.infer

export const GetDeploymentResponseSchema = type({
  'AutoDeployed?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether a deployment was automatically released.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time when the Deployment resource was created.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe('The identifier for the deployment.'),
  ),
  'DeploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
  ),
  'DeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe('May contain additional feedback on the status of an API deployment.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the deployment.'),
  ),
})

export type GetDeploymentResponse = typeof GetDeploymentResponseSchema.infer

export const DeploymentSchema = type({
  'AutoDeployed?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether a deployment was automatically released.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time when the Deployment resource was created.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe('The identifier for the deployment.'),
  ),
  'DeploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
  ),
  'DeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe('May contain additional feedback on the status of an API deployment.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the deployment.'),
  ),
}).describe(
  'An immutable representation of an API that can be called by users. A Deployment must be associated with a Stage for it to be callable over the internet.',
)

export type Deployment = typeof DeploymentSchema.infer

export const ListOfDeploymentSchema = type(DeploymentSchema).array()

export type ListOfDeployment = typeof ListOfDeploymentSchema.infer

export const GetDeploymentsResponseSchema = type({
  'Items?': type(ListOfDeploymentSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetDeploymentsResponse = typeof GetDeploymentsResponseSchema.infer

export const GetDomainNameResponseSchema = type({
  'ApiMappingSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The API mapping selection expression.'),
  ),
  'DomainName?': type(StringWithLengthBetween1And512Schema).and(
    type('unknown').describe('The name of the DomainName resource.'),
  ),
  'DomainNameConfigurations?': type(DomainNameConfigurationsSchema).and(
    type('unknown').describe('The domain name configurations.'),
  ),
  'MutualTlsAuthentication?': type(MutualTlsAuthenticationSchema).and(
    type('unknown').describe(
      'The mutual TLS authentication configuration for a custom domain name.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The collection of tags associated with a domain name.'),
  ),
})

export type GetDomainNameResponse = typeof GetDomainNameResponseSchema.infer

export const DomainNameSchema = type({
  'ApiMappingSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The API mapping selection expression.'),
  ),
  DomainName: type(StringWithLengthBetween1And512Schema).and(
    type('unknown').describe('The name of the DomainName resource.'),
  ),
  'DomainNameConfigurations?': type(DomainNameConfigurationsSchema).and(
    type('unknown').describe('The domain name configurations.'),
  ),
  'MutualTlsAuthentication?': type(MutualTlsAuthenticationSchema).and(
    type('unknown').describe(
      'The mutual TLS authentication configuration for a custom domain name.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The collection of tags associated with a domain name.'),
  ),
}).describe('Represents a domain name.')

export type DomainName = typeof DomainNameSchema.infer

export const ListOfDomainNameSchema = type(DomainNameSchema).array()

export type ListOfDomainName = typeof ListOfDomainNameSchema.infer

export const GetDomainNamesResponseSchema = type({
  'Items?': type(ListOfDomainNameSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetDomainNamesResponse = typeof GetDomainNamesResponseSchema.infer

export const GetIntegrationResultSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
    ),
  ),
  'ConnectionId?': type(StringWithLengthBetween1And1024Schema).and(
    type('unknown').describe(
      'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
    ),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
    ),
  ),
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('Represents the description of an integration.'),
  ),
  'IntegrationId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of an integration.'),
  ),
  'IntegrationMethod?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe("Specifies the integration's HTTP method type."),
  ),
  'IntegrationResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
    ),
  ),
  'IntegrationSubtype?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
    ),
  ),
  'IntegrationType?': type(IntegrationTypeSchema).and(
    type('unknown').describe(
      '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
    ),
  ),
  'IntegrationUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
    ),
  ),
  'PassthroughBehavior?': type(PassthroughBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
    ),
  ),
  'PayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
    ),
  ),
  'RequestParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
    ),
  ),
  'RequestTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseParameters?': type(ResponseParametersSchema).and(
    type('unknown').describe(
      'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The template selection expression for the integration. Supported only for WebSocket APIs.',
    ),
  ),
  'TimeoutInMillis?': type(IntegerWithLengthBetween50And30000Schema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
    ),
  ),
  'TlsConfig?': type(TlsConfigSchema).and(
    type('unknown').describe(
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
    ),
  ),
})

export type GetIntegrationResult = typeof GetIntegrationResultSchema.infer

export const GetIntegrationResponseResponseSchema = type({
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'IntegrationResponseId?': type(IdSchema).and(
    type('unknown').describe('The integration response ID.'),
  ),
  'IntegrationResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The integration response key.'),
  ),
  'ResponseParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
    ),
  ),
  'ResponseTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The template selection expressions for the integration response.'),
  ),
})

export type GetIntegrationResponseResponse = typeof GetIntegrationResponseResponseSchema.infer

export const IntegrationResponseSchema = type({
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'IntegrationResponseId?': type(IdSchema).and(
    type('unknown').describe('The integration response ID.'),
  ),
  IntegrationResponseKey: type(SelectionKeySchema).and(
    type('unknown').describe('The integration response key.'),
  ),
  'ResponseParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
    ),
  ),
  'ResponseTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The template selection expressions for the integration response.'),
  ),
}).describe('Represents an integration response.')

export type IntegrationResponse = typeof IntegrationResponseSchema.infer

export const ListOfIntegrationResponseSchema = type(IntegrationResponseSchema).array()

export type ListOfIntegrationResponse = typeof ListOfIntegrationResponseSchema.infer

export const GetIntegrationResponsesResponseSchema = type({
  'Items?': type(ListOfIntegrationResponseSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetIntegrationResponsesResponse = typeof GetIntegrationResponsesResponseSchema.infer

export const IntegrationSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
    ),
  ),
  'ConnectionId?': type(StringWithLengthBetween1And1024Schema).and(
    type('unknown').describe(
      'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
    ),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
    ),
  ),
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('Represents the description of an integration.'),
  ),
  'IntegrationId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of an integration.'),
  ),
  'IntegrationMethod?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe("Specifies the integration's HTTP method type."),
  ),
  'IntegrationResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
    ),
  ),
  'IntegrationSubtype?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
    ),
  ),
  'IntegrationType?': type(IntegrationTypeSchema).and(
    type('unknown').describe(
      '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
    ),
  ),
  'IntegrationUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
    ),
  ),
  'PassthroughBehavior?': type(PassthroughBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
    ),
  ),
  'PayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
    ),
  ),
  'RequestParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
    ),
  ),
  'RequestTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseParameters?': type(ResponseParametersSchema).and(
    type('unknown').describe(
      'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The template selection expression for the integration. Supported only for WebSocket APIs.',
    ),
  ),
  'TimeoutInMillis?': type(IntegerWithLengthBetween50And30000Schema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
    ),
  ),
  'TlsConfig?': type(TlsConfigSchema).and(
    type('unknown').describe(
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
    ),
  ),
}).describe('Represents an integration.')

export type Integration = typeof IntegrationSchema.infer

export const ListOfIntegrationSchema = type(IntegrationSchema).array()

export type ListOfIntegration = typeof ListOfIntegrationSchema.infer

export const GetIntegrationsResponseSchema = type({
  'Items?': type(ListOfIntegrationSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetIntegrationsResponse = typeof GetIntegrationsResponseSchema.infer

export const GetModelResponseSchema = type({
  'ContentType?': type(StringWithLengthBetween1And256Schema).and(
    type('unknown').describe('The content-type for the model, for example, "application/json".'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the model.'),
  ),
  'ModelId?': type(IdSchema).and(type('unknown').describe('The model identifier.')),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the model. Must be alphanumeric.'),
  ),
  'Schema?': type(StringWithLengthBetween0And32KSchema).and(
    type('unknown').describe(
      'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
    ),
  ),
})

export type GetModelResponse = typeof GetModelResponseSchema.infer

export const GetModelTemplateResponseSchema = type({
  'Value?': type(StringSchema).and(type('unknown').describe('The template value.')),
})

export type GetModelTemplateResponse = typeof GetModelTemplateResponseSchema.infer

export const ModelSchema = type({
  'ContentType?': type(StringWithLengthBetween1And256Schema).and(
    type('unknown').describe('The content-type for the model, for example, "application/json".'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the model.'),
  ),
  'ModelId?': type(IdSchema).and(type('unknown').describe('The model identifier.')),
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the model. Must be alphanumeric.'),
  ),
  'Schema?': type(StringWithLengthBetween0And32KSchema).and(
    type('unknown').describe(
      'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
    ),
  ),
}).describe(
  'Represents a data model for an API. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html">Create Models and Mapping Templates for Request and Response Mappings</a>.',
)

export type Model = typeof ModelSchema.infer

export const ListOfModelSchema = type(ModelSchema).array()

export type ListOfModel = typeof ListOfModelSchema.infer

export const GetModelsResponseSchema = type({
  'Items?': type(ListOfModelSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetModelsResponse = typeof GetModelsResponseSchema.infer

export const GetRouteResultSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
    ),
  ),
  'ApiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
    ),
  ),
  'AuthorizationScopes?': type(AuthorizationScopesSchema).and(
    type('unknown').describe(
      'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
    ),
  ),
  'AuthorizationType?': type(AuthorizationTypeSchema).and(
    type('unknown').describe(
      'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
    ),
  ),
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'OperationName?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('The operation name for the route.'),
  ),
  'RequestModels?': type(RouteModelsSchema).and(
    type('unknown').describe(
      'The request models for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RequestParameters?': type(RouteParametersSchema).and(
    type('unknown').describe(
      'The request parameters for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RouteId?': type(IdSchema).and(type('unknown').describe('The route ID.')),
  'RouteKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The route key for the route.'),
  ),
  'RouteResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route response selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'Target?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The target for the route.'),
  ),
})

export type GetRouteResult = typeof GetRouteResultSchema.infer

export const GetRouteResponseResponseSchema = type({
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseModels?': type(RouteModelsSchema).and(
    type('unknown').describe('Represents the response models of a route response.'),
  ),
  'ResponseParameters?': type(RouteParametersSchema).and(
    type('unknown').describe('Represents the response parameters of a route response.'),
  ),
  'RouteResponseId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of a route response.'),
  ),
  'RouteResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('Represents the route response key of a route response.'),
  ),
})

export type GetRouteResponseResponse = typeof GetRouteResponseResponseSchema.infer

export const RouteResponseSchema = type({
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseModels?': type(RouteModelsSchema).and(
    type('unknown').describe('Represents the response models of a route response.'),
  ),
  'ResponseParameters?': type(RouteParametersSchema).and(
    type('unknown').describe('Represents the response parameters of a route response.'),
  ),
  'RouteResponseId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of a route response.'),
  ),
  RouteResponseKey: type(SelectionKeySchema).and(
    type('unknown').describe('Represents the route response key of a route response.'),
  ),
}).describe('Represents a route response.')

export type RouteResponse = typeof RouteResponseSchema.infer

export const ListOfRouteResponseSchema = type(RouteResponseSchema).array()

export type ListOfRouteResponse = typeof ListOfRouteResponseSchema.infer

export const GetRouteResponsesResponseSchema = type({
  'Items?': type(ListOfRouteResponseSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetRouteResponsesResponse = typeof GetRouteResponsesResponseSchema.infer

export const RouteSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
    ),
  ),
  'ApiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
    ),
  ),
  'AuthorizationScopes?': type(AuthorizationScopesSchema).and(
    type('unknown').describe(
      'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
    ),
  ),
  'AuthorizationType?': type(AuthorizationTypeSchema).and(
    type('unknown').describe(
      'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
    ),
  ),
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'OperationName?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('The operation name for the route.'),
  ),
  'RequestModels?': type(RouteModelsSchema).and(
    type('unknown').describe(
      'The request models for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RequestParameters?': type(RouteParametersSchema).and(
    type('unknown').describe(
      'The request parameters for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RouteId?': type(IdSchema).and(type('unknown').describe('The route ID.')),
  RouteKey: type(SelectionKeySchema).and(type('unknown').describe('The route key for the route.')),
  'RouteResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route response selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'Target?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The target for the route.'),
  ),
}).describe('Represents a route.')

export type Route = typeof RouteSchema.infer

export const ListOfRouteSchema = type(RouteSchema).array()

export type ListOfRoute = typeof ListOfRouteSchema.infer

export const GetRoutesResponseSchema = type({
  'Items?': type(ListOfRouteSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetRoutesResponse = typeof GetRoutesResponseSchema.infer

export const GetStageResponseSchema = type({
  'AccessLogSettings?': type(AccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access in this stage.'),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
    ),
  ),
  'AutoDeploy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
    ),
  ),
  'ClientCertificateId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
    ),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was created.'),
  ),
  'DefaultRouteSettings?': type(RouteSettingsSchema).and(
    type('unknown').describe('Default route settings for the stage.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe(
      "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the stage.'),
  ),
  'LastDeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
    ),
  ),
  'LastUpdatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was last updated.'),
  ),
  'RouteSettings?': type(RouteSettingsMapSchema).and(
    type('unknown').describe('Route settings for the stage, by routeKey.'),
  ),
  'StageName?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the stage.'),
  ),
  'StageVariables?': type(StageVariablesMapSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
})

export type GetStageResponse = typeof GetStageResponseSchema.infer

export const StageSchema = type({
  'AccessLogSettings?': type(AccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access in this stage.'),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
    ),
  ),
  'AutoDeploy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
    ),
  ),
  'ClientCertificateId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
    ),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was created.'),
  ),
  'DefaultRouteSettings?': type(RouteSettingsSchema).and(
    type('unknown').describe('Default route settings for the stage.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe(
      "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the stage.'),
  ),
  'LastDeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
    ),
  ),
  'LastUpdatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was last updated.'),
  ),
  'RouteSettings?': type(RouteSettingsMapSchema).and(
    type('unknown').describe('Route settings for the stage, by routeKey.'),
  ),
  StageName: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the stage.'),
  ),
  'StageVariables?': type(StageVariablesMapSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe('Represents an API stage.')

export type Stage = typeof StageSchema.infer

export const ListOfStageSchema = type(StageSchema).array()

export type ListOfStage = typeof ListOfStageSchema.infer

export const GetStagesResponseSchema = type({
  'Items?': type(ListOfStageSchema).and(
    type('unknown').describe('The elements from this collection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetStagesResponse = typeof GetStagesResponseSchema.infer

export const GetTagsResponseSchema = type({ 'Tags?': type(TagsSchema).and('unknown') })

export type GetTagsResponse = typeof GetTagsResponseSchema.infer

export const GetVpcLinkResponseSchema = type({
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the VPC link was created.'),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the VPC link.'),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdListSchema).and(
    type('unknown').describe('A list of security group IDs for the VPC link.'),
  ),
  'SubnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe('A list of subnet IDs to include in the VPC link.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags for the VPC link.')),
  'VpcLinkId?': type(IdSchema).and(type('unknown').describe('The ID of the VPC link.')),
  'VpcLinkStatus?': type(VpcLinkStatusSchema).and(
    type('unknown').describe('The status of the VPC link.'),
  ),
  'VpcLinkStatusMessage?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('A message summarizing the cause of the status of the VPC link.'),
  ),
  'VpcLinkVersion?': type(VpcLinkVersionSchema).and(
    type('unknown').describe('The version of the VPC link.'),
  ),
})

export type GetVpcLinkResponse = typeof GetVpcLinkResponseSchema.infer

export const VpcLinkSchema = type({
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the VPC link was created.'),
  ),
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the VPC link.'),
  ),
  SecurityGroupIds: type(SecurityGroupIdListSchema).and(
    type('unknown').describe('A list of security group IDs for the VPC link.'),
  ),
  SubnetIds: type(SubnetIdListSchema).and(
    type('unknown').describe('A list of subnet IDs to include in the VPC link.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags for the VPC link.')),
  VpcLinkId: type(IdSchema).and(type('unknown').describe('The ID of the VPC link.')),
  'VpcLinkStatus?': type(VpcLinkStatusSchema).and(
    type('unknown').describe('The status of the VPC link.'),
  ),
  'VpcLinkStatusMessage?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('A message summarizing the cause of the status of the VPC link.'),
  ),
  'VpcLinkVersion?': type(VpcLinkVersionSchema).and(
    type('unknown').describe('The version of the VPC link.'),
  ),
}).describe('Represents a VPC link.')

export type VpcLink = typeof VpcLinkSchema.infer

export const ListOfVpcLinkSchema = type(VpcLinkSchema).array()

export type ListOfVpcLink = typeof ListOfVpcLinkSchema.infer

export const GetVpcLinksResponseSchema = type({
  'Items?': type(ListOfVpcLinkSchema).and(type('unknown').describe('A collection of VPC links.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next page of elements from this collection. Not valid for the last element of the collection.',
    ),
  ),
})

export type GetVpcLinksResponse = typeof GetVpcLinksResponseSchema.infer

export const ImportApiResponseSchema = type({
  'ApiEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
    ),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
    ),
  ),
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API ID.')),
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe('A CORS configuration. Supported only for HTTP APIs.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the API was created.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  'ImportInfo?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  'ProtocolType?': type(ProtocolTypeSchema).and(type('unknown').describe('The API protocol.')),
  'RouteSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('A collection of tags associated with the API.'),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
  'Warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The warning messages reported when failonwarnings is turned on during API import.',
    ),
  ),
})

export type ImportApiResponse = typeof ImportApiResponseSchema.infer

export const ReimportApiResponseSchema = type({
  'ApiEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
    ),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
    ),
  ),
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API ID.')),
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe('A CORS configuration. Supported only for HTTP APIs.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the API was created.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  'ImportInfo?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  'ProtocolType?': type(ProtocolTypeSchema).and(type('unknown').describe('The API protocol.')),
  'RouteSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('A collection of tags associated with the API.'),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
  'Warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The warning messages reported when failonwarnings is turned on during API import.',
    ),
  ),
})

export type ReimportApiResponse = typeof ReimportApiResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UpdateApiResponseSchema = type({
  'ApiEndpoint?': type(StringSchema).and(
    type('unknown').describe(
      'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
    ),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
    ),
  ),
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API ID.')),
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe('A CORS configuration. Supported only for HTTP APIs.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the API was created.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  'ImportInfo?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  'ProtocolType?': type(ProtocolTypeSchema).and(type('unknown').describe('The API protocol.')),
  'RouteSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('A collection of tags associated with the API.'),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
  'Warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The warning messages reported when failonwarnings is turned on during API import.',
    ),
  ),
})

export type UpdateApiResponse = typeof UpdateApiResponseSchema.infer

export const UpdateApiMappingResponseSchema = type({
  'ApiId?': type(IdSchema).and(type('unknown').describe('The API identifier.')),
  'ApiMappingId?': type(IdSchema).and(type('unknown').describe('The API mapping identifier.')),
  'ApiMappingKey?': type(SelectionKeySchema).and(type('unknown').describe('The API mapping key.')),
  'Stage?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The API stage.'),
  ),
})

export type UpdateApiMappingResponse = typeof UpdateApiMappingResponseSchema.infer

export const UpdateAuthorizerResponseSchema = type({
  'AuthorizerCredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(type('unknown').describe('The authorizer identifier.')),
  'AuthorizerPayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
    ),
  ),
  'AuthorizerResultTtlInSeconds?': type(IntegerWithLengthBetween0And3600Schema).and(
    type('unknown').describe(
      'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
    ),
  ),
  'AuthorizerType?': type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
    ),
  ),
  'AuthorizerUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
    ),
  ),
  'EnableSimpleResponses?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
    ),
  ),
  'IdentitySource?': type(IdentitySourceListSchema).and(
    type('unknown').describe(
      '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
    ),
  ),
  'IdentityValidationExpression?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The validation expression does not apply to the REQUEST authorizer.'),
  ),
  'JwtConfiguration?': type(JWTConfigurationSchema).and(
    type('unknown').describe(
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the authorizer.'),
  ),
})

export type UpdateAuthorizerResponse = typeof UpdateAuthorizerResponseSchema.infer

export const UpdateDeploymentResponseSchema = type({
  'AutoDeployed?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether a deployment was automatically released.'),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The date and time when the Deployment resource was created.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe('The identifier for the deployment.'),
  ),
  'DeploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
  ),
  'DeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe('May contain additional feedback on the status of an API deployment.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the deployment.'),
  ),
})

export type UpdateDeploymentResponse = typeof UpdateDeploymentResponseSchema.infer

export const UpdateDomainNameResponseSchema = type({
  'ApiMappingSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The API mapping selection expression.'),
  ),
  'DomainName?': type(StringWithLengthBetween1And512Schema).and(
    type('unknown').describe('The name of the DomainName resource.'),
  ),
  'DomainNameConfigurations?': type(DomainNameConfigurationsSchema).and(
    type('unknown').describe('The domain name configurations.'),
  ),
  'MutualTlsAuthentication?': type(MutualTlsAuthenticationSchema).and(
    type('unknown').describe(
      'The mutual TLS authentication configuration for a custom domain name.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The collection of tags associated with a domain name.'),
  ),
})

export type UpdateDomainNameResponse = typeof UpdateDomainNameResponseSchema.infer

export const UpdateIntegrationResultSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
    ),
  ),
  'ConnectionId?': type(StringWithLengthBetween1And1024Schema).and(
    type('unknown').describe(
      'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
    ),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
    ),
  ),
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('Represents the description of an integration.'),
  ),
  'IntegrationId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of an integration.'),
  ),
  'IntegrationMethod?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe("Specifies the integration's HTTP method type."),
  ),
  'IntegrationResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
    ),
  ),
  'IntegrationSubtype?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
    ),
  ),
  'IntegrationType?': type(IntegrationTypeSchema).and(
    type('unknown').describe(
      '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
    ),
  ),
  'IntegrationUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
    ),
  ),
  'PassthroughBehavior?': type(PassthroughBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
    ),
  ),
  'PayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
    ),
  ),
  'RequestParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
    ),
  ),
  'RequestTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseParameters?': type(ResponseParametersSchema).and(
    type('unknown').describe(
      'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The template selection expression for the integration. Supported only for WebSocket APIs.',
    ),
  ),
  'TimeoutInMillis?': type(IntegerWithLengthBetween50And30000Schema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
    ),
  ),
  'TlsConfig?': type(TlsConfigSchema).and(
    type('unknown').describe(
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
    ),
  ),
})

export type UpdateIntegrationResult = typeof UpdateIntegrationResultSchema.infer

export const UpdateIntegrationResponseResponseSchema = type({
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'IntegrationResponseId?': type(IdSchema).and(
    type('unknown').describe('The integration response ID.'),
  ),
  'IntegrationResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The integration response key.'),
  ),
  'ResponseParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
    ),
  ),
  'ResponseTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The template selection expressions for the integration response.'),
  ),
})

export type UpdateIntegrationResponseResponse = typeof UpdateIntegrationResponseResponseSchema.infer

export const UpdateModelResponseSchema = type({
  'ContentType?': type(StringWithLengthBetween1And256Schema).and(
    type('unknown').describe('The content-type for the model, for example, "application/json".'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the model.'),
  ),
  'ModelId?': type(IdSchema).and(type('unknown').describe('The model identifier.')),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the model. Must be alphanumeric.'),
  ),
  'Schema?': type(StringWithLengthBetween0And32KSchema).and(
    type('unknown').describe(
      'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
    ),
  ),
})

export type UpdateModelResponse = typeof UpdateModelResponseSchema.infer

export const UpdateRouteResultSchema = type({
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
    ),
  ),
  'ApiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
    ),
  ),
  'AuthorizationScopes?': type(AuthorizationScopesSchema).and(
    type('unknown').describe(
      'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
    ),
  ),
  'AuthorizationType?': type(AuthorizationTypeSchema).and(
    type('unknown').describe(
      'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
    ),
  ),
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'OperationName?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('The operation name for the route.'),
  ),
  'RequestModels?': type(RouteModelsSchema).and(
    type('unknown').describe(
      'The request models for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RequestParameters?': type(RouteParametersSchema).and(
    type('unknown').describe(
      'The request parameters for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RouteId?': type(IdSchema).and(type('unknown').describe('The route ID.')),
  'RouteKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The route key for the route.'),
  ),
  'RouteResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route response selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'Target?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The target for the route.'),
  ),
})

export type UpdateRouteResult = typeof UpdateRouteResultSchema.infer

export const UpdateRouteResponseResponseSchema = type({
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseModels?': type(RouteModelsSchema).and(
    type('unknown').describe('Represents the response models of a route response.'),
  ),
  'ResponseParameters?': type(RouteParametersSchema).and(
    type('unknown').describe('Represents the response parameters of a route response.'),
  ),
  'RouteResponseId?': type(IdSchema).and(
    type('unknown').describe('Represents the identifier of a route response.'),
  ),
  'RouteResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('Represents the route response key of a route response.'),
  ),
})

export type UpdateRouteResponseResponse = typeof UpdateRouteResponseResponseSchema.infer

export const UpdateStageResponseSchema = type({
  'AccessLogSettings?': type(AccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access in this stage.'),
  ),
  'ApiGatewayManaged?': type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
    ),
  ),
  'AutoDeploy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
    ),
  ),
  'ClientCertificateId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
    ),
  ),
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was created.'),
  ),
  'DefaultRouteSettings?': type(RouteSettingsSchema).and(
    type('unknown').describe('Default route settings for the stage.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe(
      "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the stage.'),
  ),
  'LastDeploymentStatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
    ),
  ),
  'LastUpdatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the stage was last updated.'),
  ),
  'RouteSettings?': type(RouteSettingsMapSchema).and(
    type('unknown').describe('Route settings for the stage, by routeKey.'),
  ),
  'StageName?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the stage.'),
  ),
  'StageVariables?': type(StageVariablesMapSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
})

export type UpdateStageResponse = typeof UpdateStageResponseSchema.infer

export const UpdateVpcLinkResponseSchema = type({
  'CreatedDate?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The timestamp when the VPC link was created.'),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the VPC link.'),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdListSchema).and(
    type('unknown').describe('A list of security group IDs for the VPC link.'),
  ),
  'SubnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe('A list of subnet IDs to include in the VPC link.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('Tags for the VPC link.')),
  'VpcLinkId?': type(IdSchema).and(type('unknown').describe('The ID of the VPC link.')),
  'VpcLinkStatus?': type(VpcLinkStatusSchema).and(
    type('unknown').describe('The status of the VPC link.'),
  ),
  'VpcLinkStatusMessage?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('A message summarizing the cause of the status of the VPC link.'),
  ),
  'VpcLinkVersion?': type(VpcLinkVersionSchema).and(
    type('unknown').describe('The version of the VPC link.'),
  ),
})

export type UpdateVpcLinkResponse = typeof UpdateVpcLinkResponseSchema.infer

export const CreateApiMappingRequestSchema = type({
  ApiId: type(IdSchema).and(type('unknown').describe('The API identifier.')),
  'ApiMappingKey?': type(SelectionKeySchema).and(type('unknown').describe('The API mapping key.')),
  Stage: type(StringWithLengthBetween1And128Schema).and(type('unknown').describe('The API stage.')),
}).describe('Creates a new ApiMapping resource to represent an API mapping.')

export type CreateApiMappingRequest = typeof CreateApiMappingRequestSchema.infer

export const CreateApiRequestSchema = type({
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe(
      'A CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
    ),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null. Currently, this property is not used for HTTP integrations. Supported only for HTTP APIs.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  ProtocolType: type(ProtocolTypeSchema).and(type('unknown').describe('The API protocol.')),
  'RouteKey?': type(SelectionKeySchema).and(
    type('unknown').describe(
      "This property is part of quick create. If you don't specify a routeKey, a default route of $default is created. The $default route acts as a catch-all for any request made to your API, for a particular stage. The $default route key can't be modified. You can add routes after creating the API, and you can update the route keys of additional routes. Supported only for HTTP APIs.",
    ),
  ),
  'RouteSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
  'Target?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      'This property is part of quick create. Quick create produces an API with an integration, a default catch-all route, and a default stage which is configured to automatically deploy changes. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. Supported only for HTTP APIs.',
    ),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
}).describe('Creates a new Api resource to represent an API.')

export type CreateApiRequest = typeof CreateApiRequestSchema.infer

export const CreateAuthorizerRequestSchema = type({
  'AuthorizerCredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
    ),
  ),
  'AuthorizerPayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
    ),
  ),
  'AuthorizerResultTtlInSeconds?': type(IntegerWithLengthBetween0And3600Schema).and(
    type('unknown').describe(
      'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
    ),
  ),
  AuthorizerType: type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
    ),
  ),
  'AuthorizerUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
    ),
  ),
  'EnableSimpleResponses?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
    ),
  ),
  IdentitySource: type(IdentitySourceListSchema).and(
    type('unknown').describe(
      '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
    ),
  ),
  'IdentityValidationExpression?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('This parameter is not used.'),
  ),
  'JwtConfiguration?': type(JWTConfigurationSchema).and(
    type('unknown').describe(
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
    ),
  ),
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the authorizer.'),
  ),
}).describe('Creates a new Authorizer resource to represent an authorizer.')

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequestSchema.infer

export const CreateDeploymentRequestSchema = type({
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the deployment resource.'),
  ),
  'StageName?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'The name of the Stage resource for the Deployment resource to create.',
    ),
  ),
}).describe('Creates a new Deployment resource to represent a deployment.')

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const MutualTlsAuthenticationInputSchema = type({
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
})

export type MutualTlsAuthenticationInput = typeof MutualTlsAuthenticationInputSchema.infer

export const CreateDomainNameRequestSchema = type({
  DomainName: type(StringWithLengthBetween1And512Schema).and(
    type('unknown').describe('The domain name.'),
  ),
  'DomainNameConfigurations?': type(DomainNameConfigurationsSchema).and(
    type('unknown').describe('The domain name configurations.'),
  ),
  'MutualTlsAuthentication?': type(MutualTlsAuthenticationInputSchema).and(
    type('unknown').describe(
      'The mutual TLS authentication configuration for a custom domain name.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The collection of tags associated with a domain name.'),
  ),
}).describe('Creates a new DomainName resource to represent a domain name.')

export type CreateDomainNameRequest = typeof CreateDomainNameRequestSchema.infer

export const TlsConfigInputSchema = type({
  'ServerNameToVerify?': type(StringWithLengthBetween1And512Schema).and(
    type('unknown').describe(
      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
    ),
  ),
}).describe(
  'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
)

export type TlsConfigInput = typeof TlsConfigInputSchema.infer

export const CreateIntegrationRequestSchema = type({
  'ConnectionId?': type(StringWithLengthBetween1And1024Schema).and(
    type('unknown').describe(
      'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
    ),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
    ),
  ),
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the integration.'),
  ),
  'IntegrationMethod?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe("Specifies the integration's HTTP method type."),
  ),
  'IntegrationSubtype?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
    ),
  ),
  IntegrationType: type(IntegrationTypeSchema).and(
    type('unknown').describe(
      '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
    ),
  ),
  'IntegrationUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
    ),
  ),
  'PassthroughBehavior?': type(PassthroughBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
    ),
  ),
  'PayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
    ),
  ),
  'RequestParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n               , where \n                  <replaceable>{location}</replaceable>\n                is querystring, path, or header; and \n                  <replaceable>{name}</replaceable>\n                must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
    ),
  ),
  'RequestTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseParameters?': type(ResponseParametersSchema).and(
    type('unknown').describe(
      'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The template selection expression for the integration.'),
  ),
  'TimeoutInMillis?': type(IntegerWithLengthBetween50And30000Schema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
    ),
  ),
  'TlsConfig?': type(TlsConfigInputSchema).and(
    type('unknown').describe(
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
    ),
  ),
}).describe('Creates a new Integration resource to represent an integration.')

export type CreateIntegrationRequest = typeof CreateIntegrationRequestSchema.infer

export const CreateIntegrationResponseRequestSchema = type({
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  IntegrationResponseKey: type(SelectionKeySchema).and(
    type('unknown').describe('The integration response key.'),
  ),
  'ResponseParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where {name} is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where {name} is a valid and unique response header name and {JSON-expression} is a valid JSON expression without the $ prefix.',
    ),
  ),
  'ResponseTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The template selection expression for the integration response. Supported only for WebSocket APIs.',
    ),
  ),
}).describe('Creates a new IntegrationResponse resource to represent an integration response.')

export type CreateIntegrationResponseRequest = typeof CreateIntegrationResponseRequestSchema.infer

export const CreateModelRequestSchema = type({
  'ContentType?': type(StringWithLengthBetween1And256Schema).and(
    type('unknown').describe('The content-type for the model, for example, "application/json".'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the model.'),
  ),
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the model. Must be alphanumeric.'),
  ),
  Schema: type(StringWithLengthBetween0And32KSchema).and(
    type('unknown').describe(
      'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
    ),
  ),
}).describe('Creates a new Model.')

export type CreateModelRequest = typeof CreateModelRequestSchema.infer

export const CreateRouteRequestSchema = type({
  'ApiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'AuthorizationScopes?': type(AuthorizationScopesSchema).and(
    type('unknown').describe('The authorization scopes supported by this route.'),
  ),
  'AuthorizationType?': type(AuthorizationTypeSchema).and(
    type('unknown').describe(
      'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
    ),
  ),
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'OperationName?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('The operation name for the route.'),
  ),
  'RequestModels?': type(RouteModelsSchema).and(
    type('unknown').describe(
      'The request models for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RequestParameters?': type(RouteParametersSchema).and(
    type('unknown').describe(
      'The request parameters for the route. Supported only for WebSocket APIs.',
    ),
  ),
  RouteKey: type(SelectionKeySchema).and(type('unknown').describe('The route key for the route.')),
  'RouteResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route response selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'Target?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The target for the route.'),
  ),
}).describe('Creates a new Route resource to represent a route.')

export type CreateRouteRequest = typeof CreateRouteRequestSchema.infer

export const CreateRouteResponseRequestSchema = type({
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route response. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseModels?': type(RouteModelsSchema).and(
    type('unknown').describe('The response models for the route response.'),
  ),
  'ResponseParameters?': type(RouteParametersSchema).and(
    type('unknown').describe('The route response parameters.'),
  ),
  RouteResponseKey: type(SelectionKeySchema).and(
    type('unknown').describe('The route response key.'),
  ),
}).describe('Creates a new RouteResponse resource to represent a route response.')

export type CreateRouteResponseRequest = typeof CreateRouteResponseRequestSchema.infer

export const CreateStageRequestSchema = type({
  'AccessLogSettings?': type(AccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access in this stage.'),
  ),
  'AutoDeploy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
    ),
  ),
  'ClientCertificateId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
    ),
  ),
  'DefaultRouteSettings?': type(RouteSettingsSchema).and(
    type('unknown').describe('The default route settings for the stage.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe('The deployment identifier of the API stage.'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the API stage.'),
  ),
  'RouteSettings?': type(RouteSettingsMapSchema).and(
    type('unknown').describe('Route settings for the stage, by routeKey.'),
  ),
  StageName: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the stage.'),
  ),
  'StageVariables?': type(StageVariablesMapSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe('Creates a new Stage resource to represent a stage.')

export type CreateStageRequest = typeof CreateStageRequestSchema.infer

export const CreateVpcLinkRequestSchema = type({
  Name: type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the VPC link.'),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdListSchema).and(
    type('unknown').describe('A list of security group IDs for the VPC link.'),
  ),
  SubnetIds: type(SubnetIdListSchema).and(
    type('unknown').describe('A list of subnet IDs to include in the VPC link.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('A list of tags.')),
}).describe('Creates a VPC link')

export type CreateVpcLinkRequest = typeof CreateVpcLinkRequestSchema.infer

export const DeleteAccessLogSettingsRequestSchema = type({})

export type DeleteAccessLogSettingsRequest = typeof DeleteAccessLogSettingsRequestSchema.infer

export const DeleteApiMappingRequestSchema = type({})

export type DeleteApiMappingRequest = typeof DeleteApiMappingRequestSchema.infer

export const DeleteApiRequestSchema = type({})

export type DeleteApiRequest = typeof DeleteApiRequestSchema.infer

export const DeleteAuthorizerRequestSchema = type({})

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequestSchema.infer

export const DeleteCorsConfigurationRequestSchema = type({})

export type DeleteCorsConfigurationRequest = typeof DeleteCorsConfigurationRequestSchema.infer

export const DeleteDeploymentRequestSchema = type({})

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequestSchema.infer

export const DeleteDomainNameRequestSchema = type({})

export type DeleteDomainNameRequest = typeof DeleteDomainNameRequestSchema.infer

export const DeleteIntegrationRequestSchema = type({})

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequestSchema.infer

export const DeleteIntegrationResponseRequestSchema = type({})

export type DeleteIntegrationResponseRequest = typeof DeleteIntegrationResponseRequestSchema.infer

export const DeleteModelRequestSchema = type({})

export type DeleteModelRequest = typeof DeleteModelRequestSchema.infer

export const DeleteRouteRequestSchema = type({})

export type DeleteRouteRequest = typeof DeleteRouteRequestSchema.infer

export const DeleteRouteRequestParameterRequestSchema = type({})

export type DeleteRouteRequestParameterRequest =
  typeof DeleteRouteRequestParameterRequestSchema.infer

export const DeleteRouteResponseRequestSchema = type({})

export type DeleteRouteResponseRequest = typeof DeleteRouteResponseRequestSchema.infer

export const DeleteRouteSettingsRequestSchema = type({})

export type DeleteRouteSettingsRequest = typeof DeleteRouteSettingsRequestSchema.infer

export const DeleteStageRequestSchema = type({})

export type DeleteStageRequest = typeof DeleteStageRequestSchema.infer

export const DeleteVpcLinkRequestSchema = type({})

export type DeleteVpcLinkRequest = typeof DeleteVpcLinkRequestSchema.infer

export const ExportApiRequestSchema = type({})

export type ExportApiRequest = typeof ExportApiRequestSchema.infer

export const ResetAuthorizersCacheRequestSchema = type({})

export type ResetAuthorizersCacheRequest = typeof ResetAuthorizersCacheRequestSchema.infer

export const GetApiMappingRequestSchema = type({})

export type GetApiMappingRequest = typeof GetApiMappingRequestSchema.infer

export const GetApiMappingsRequestSchema = type({})

export type GetApiMappingsRequest = typeof GetApiMappingsRequestSchema.infer

export const GetApiRequestSchema = type({})

export type GetApiRequest = typeof GetApiRequestSchema.infer

export const GetApisRequestSchema = type({})

export type GetApisRequest = typeof GetApisRequestSchema.infer

export const GetAuthorizerRequestSchema = type({})

export type GetAuthorizerRequest = typeof GetAuthorizerRequestSchema.infer

export const GetAuthorizersRequestSchema = type({})

export type GetAuthorizersRequest = typeof GetAuthorizersRequestSchema.infer

export const GetDeploymentRequestSchema = type({})

export type GetDeploymentRequest = typeof GetDeploymentRequestSchema.infer

export const GetDeploymentsRequestSchema = type({})

export type GetDeploymentsRequest = typeof GetDeploymentsRequestSchema.infer

export const GetDomainNameRequestSchema = type({})

export type GetDomainNameRequest = typeof GetDomainNameRequestSchema.infer

export const GetDomainNamesRequestSchema = type({})

export type GetDomainNamesRequest = typeof GetDomainNamesRequestSchema.infer

export const GetIntegrationRequestSchema = type({})

export type GetIntegrationRequest = typeof GetIntegrationRequestSchema.infer

export const GetIntegrationResponseRequestSchema = type({})

export type GetIntegrationResponseRequest = typeof GetIntegrationResponseRequestSchema.infer

export const GetIntegrationResponsesRequestSchema = type({})

export type GetIntegrationResponsesRequest = typeof GetIntegrationResponsesRequestSchema.infer

export const GetIntegrationsRequestSchema = type({})

export type GetIntegrationsRequest = typeof GetIntegrationsRequestSchema.infer

export const GetModelRequestSchema = type({})

export type GetModelRequest = typeof GetModelRequestSchema.infer

export const GetModelTemplateRequestSchema = type({})

export type GetModelTemplateRequest = typeof GetModelTemplateRequestSchema.infer

export const GetModelsRequestSchema = type({})

export type GetModelsRequest = typeof GetModelsRequestSchema.infer

export const GetRouteRequestSchema = type({})

export type GetRouteRequest = typeof GetRouteRequestSchema.infer

export const GetRouteResponseRequestSchema = type({})

export type GetRouteResponseRequest = typeof GetRouteResponseRequestSchema.infer

export const GetRouteResponsesRequestSchema = type({})

export type GetRouteResponsesRequest = typeof GetRouteResponsesRequestSchema.infer

export const GetRoutesRequestSchema = type({})

export type GetRoutesRequest = typeof GetRoutesRequestSchema.infer

export const GetStageRequestSchema = type({})

export type GetStageRequest = typeof GetStageRequestSchema.infer

export const GetStagesRequestSchema = type({})

export type GetStagesRequest = typeof GetStagesRequestSchema.infer

export const GetTagsRequestSchema = type({})

export type GetTagsRequest = typeof GetTagsRequestSchema.infer

export const GetVpcLinkRequestSchema = type({})

export type GetVpcLinkRequest = typeof GetVpcLinkRequestSchema.infer

export const GetVpcLinksRequestSchema = type({})

export type GetVpcLinksRequest = typeof GetVpcLinksRequestSchema.infer

export const ImportApiRequestSchema = type({
  Body: type(StringSchema).and(
    type('unknown').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
  ),
}).describe('')

export type ImportApiRequest = typeof ImportApiRequestSchema.infer

export const ReimportApiRequestSchema = type({
  Body: type(StringSchema).and(
    type('unknown').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
  ),
}).describe('')

export type ReimportApiRequest = typeof ReimportApiRequestSchema.infer

export const TagResourceRequestSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe('Creates a new Tag resource to represent a tag.')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApiMappingRequestSchema = type({
  ApiId: type(IdSchema).and(type('unknown').describe('The API identifier.')),
  'ApiMappingKey?': type(SelectionKeySchema).and(type('unknown').describe('The API mapping key.')),
  'Stage?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The API stage.'),
  ),
}).describe('Updates an ApiMapping.')

export type UpdateApiMappingRequest = typeof UpdateApiMappingRequestSchema.infer

export const UpdateApiRequestSchema = type({
  'ApiKeySelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
    ),
  ),
  'CorsConfiguration?': type(CorsSchema).and(
    type('unknown').describe('A CORS configuration. Supported only for HTTP APIs.'),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, don't specify this parameter. Currently, this property is not used for HTTP integrations. If provided, this value replaces the credentials associated with the quick create integration. Supported only for HTTP APIs.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the API.'),
  ),
  'DisableSchemaValidation?': type(BooleanSchema).and(
    type('unknown').describe(
      'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
    ),
  ),
  'DisableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the API.'),
  ),
  'RouteKey?': type(SelectionKeySchema).and(
    type('unknown').describe(
      'This property is part of quick create. If not specified, the route created using quick create is kept. Otherwise, this value replaces the route key of the quick create route. Additional routes may still be added after the API is updated. Supported only for HTTP APIs.',
    ),
  ),
  'RouteSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
    ),
  ),
  'Target?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      "This property is part of quick create. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. The value provided updates the integration URI and integration type. You can update a quick-created target, but you can't remove it from an API. Supported only for HTTP APIs.",
    ),
  ),
  'Version?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('A version identifier for the API.'),
  ),
}).describe('Updates an Api.')

export type UpdateApiRequest = typeof UpdateApiRequestSchema.infer

export const UpdateAuthorizerRequestSchema = type({
  'AuthorizerCredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter.",
    ),
  ),
  'AuthorizerPayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
    ),
  ),
  'AuthorizerResultTtlInSeconds?': type(IntegerWithLengthBetween0And3600Schema).and(
    type('unknown').describe(
      'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
    ),
  ),
  'AuthorizerType?': type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
    ),
  ),
  'AuthorizerUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
    ),
  ),
  'EnableSimpleResponses?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
    ),
  ),
  'IdentitySource?': type(IdentitySourceListSchema).and(
    type('unknown').describe(
      '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
    ),
  ),
  'IdentityValidationExpression?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('This parameter is not used.'),
  ),
  'JwtConfiguration?': type(JWTConfigurationSchema).and(
    type('unknown').describe(
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
    ),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the authorizer.'),
  ),
}).describe('Updates an Authorizer.')

export type UpdateAuthorizerRequest = typeof UpdateAuthorizerRequestSchema.infer

export const UpdateDeploymentRequestSchema = type({
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the deployment resource.'),
  ),
}).describe('Updates a Deployment.')

export type UpdateDeploymentRequest = typeof UpdateDeploymentRequestSchema.infer

export const UpdateDomainNameRequestSchema = type({
  'DomainNameConfigurations?': type(DomainNameConfigurationsSchema).and(
    type('unknown').describe('The domain name configurations.'),
  ),
  'MutualTlsAuthentication?': type(MutualTlsAuthenticationInputSchema).and(
    type('unknown').describe(
      'The mutual TLS authentication configuration for a custom domain name.',
    ),
  ),
}).describe('Updates a DomainName.')

export type UpdateDomainNameRequest = typeof UpdateDomainNameRequestSchema.infer

export const UpdateIntegrationRequestSchema = type({
  'ConnectionId?': type(StringWithLengthBetween1And1024Schema).and(
    type('unknown').describe(
      'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
    ),
  ),
  'ConnectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
    ),
  ),
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'CredentialsArn?': type(ArnSchema).and(
    type('unknown').describe(
      "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the integration'),
  ),
  'IntegrationMethod?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe("Specifies the integration's HTTP method type."),
  ),
  'IntegrationSubtype?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe(
      'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
    ),
  ),
  'IntegrationType?': type(IntegrationTypeSchema).and(
    type('unknown').describe(
      '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
    ),
  ),
  'IntegrationUri?': type(UriWithLengthBetween1And2048Schema).and(
    type('unknown').describe(
      '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
    ),
  ),
  'PassthroughBehavior?': type(PassthroughBehaviorSchema).and(
    type('unknown').describe(
      '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
    ),
  ),
  'PayloadFormatVersion?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe(
      'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
    ),
  ),
  'RequestParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.">Transforming API requests and responses</a>.</p>',
    ),
  ),
  'RequestTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseParameters?': type(ResponseParametersSchema).and(
    type('unknown').describe(
      'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe('The template selection expression for the integration.'),
  ),
  'TimeoutInMillis?': type(IntegerWithLengthBetween50And30000Schema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
    ),
  ),
  'TlsConfig?': type(TlsConfigInputSchema).and(
    type('unknown').describe(
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
    ),
  ),
}).describe('Updates an Integration.')

export type UpdateIntegrationRequest = typeof UpdateIntegrationRequestSchema.infer

export const UpdateIntegrationResponseRequestSchema = type({
  'ContentHandlingStrategy?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
    ),
  ),
  'IntegrationResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The integration response key.'),
  ),
  'ResponseParameters?': type(IntegrationParametersSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.<replaceable>{name}</replaceable>\n               , where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.<replaceable>{name}</replaceable>\n                or integration.response.body.<replaceable>{JSON-expression}</replaceable>\n               , where \n                  <replaceable>{name}</replaceable>\n                is a valid and unique response header name and \n                  <replaceable>{JSON-expression}</replaceable>\n                is a valid JSON expression without the $ prefix.',
    ),
  ),
  'ResponseTemplates?': type(TemplateMapSchema).and(
    type('unknown').describe(
      'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
    ),
  ),
  'TemplateSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The template selection expression for the integration response. Supported only for WebSocket APIs.',
    ),
  ),
}).describe('Updates an IntegrationResponses.')

export type UpdateIntegrationResponseRequest = typeof UpdateIntegrationResponseRequestSchema.infer

export const UpdateModelRequestSchema = type({
  'ContentType?': type(StringWithLengthBetween1And256Schema).and(
    type('unknown').describe('The content-type for the model, for example, "application/json".'),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description of the model.'),
  ),
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the model.'),
  ),
  'Schema?': type(StringWithLengthBetween0And32KSchema).and(
    type('unknown').describe(
      'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
    ),
  ),
}).describe('Updates a Model.')

export type UpdateModelRequest = typeof UpdateModelRequestSchema.infer

export const UpdateRouteRequestSchema = type({
  'ApiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'AuthorizationScopes?': type(AuthorizationScopesSchema).and(
    type('unknown').describe('The authorization scopes supported by this route.'),
  ),
  'AuthorizationType?': type(AuthorizationTypeSchema).and(
    type('unknown').describe(
      'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
    ),
  ),
  'AuthorizerId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
    ),
  ),
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'OperationName?': type(StringWithLengthBetween1And64Schema).and(
    type('unknown').describe('The operation name for the route.'),
  ),
  'RequestModels?': type(RouteModelsSchema).and(
    type('unknown').describe(
      'The request models for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RequestParameters?': type(RouteParametersSchema).and(
    type('unknown').describe(
      'The request parameters for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'RouteKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The route key for the route.'),
  ),
  'RouteResponseSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The route response selection expression for the route. Supported only for WebSocket APIs.',
    ),
  ),
  'Target?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The target for the route.'),
  ),
}).describe('Updates a Route.')

export type UpdateRouteRequest = typeof UpdateRouteRequestSchema.infer

export const UpdateRouteResponseRequestSchema = type({
  'ModelSelectionExpression?': type(SelectionExpressionSchema).and(
    type('unknown').describe(
      'The model selection expression for the route response. Supported only for WebSocket APIs.',
    ),
  ),
  'ResponseModels?': type(RouteModelsSchema).and(
    type('unknown').describe('The response models for the route response.'),
  ),
  'ResponseParameters?': type(RouteParametersSchema).and(
    type('unknown').describe('The route response parameters.'),
  ),
  'RouteResponseKey?': type(SelectionKeySchema).and(
    type('unknown').describe('The route response key.'),
  ),
}).describe('Updates a RouteResponse.')

export type UpdateRouteResponseRequest = typeof UpdateRouteResponseRequestSchema.infer

export const UpdateStageRequestSchema = type({
  'AccessLogSettings?': type(AccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access in this stage.'),
  ),
  'AutoDeploy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
    ),
  ),
  'ClientCertificateId?': type(IdSchema).and(
    type('unknown').describe('The identifier of a client certificate for a Stage.'),
  ),
  'DefaultRouteSettings?': type(RouteSettingsSchema).and(
    type('unknown').describe('The default route settings for the stage.'),
  ),
  'DeploymentId?': type(IdSchema).and(
    type('unknown').describe(
      "The deployment identifier for the API stage. Can't be updated if autoDeploy is enabled.",
    ),
  ),
  'Description?': type(StringWithLengthBetween0And1024Schema).and(
    type('unknown').describe('The description for the API stage.'),
  ),
  'RouteSettings?': type(RouteSettingsMapSchema).and(
    type('unknown').describe('Route settings for the stage.'),
  ),
  'StageVariables?': type(StageVariablesMapSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
    ),
  ),
}).describe('Updates a Stage.')

export type UpdateStageRequest = typeof UpdateStageRequestSchema.infer

export const UpdateVpcLinkRequestSchema = type({
  'Name?': type(StringWithLengthBetween1And128Schema).and(
    type('unknown').describe('The name of the VPC link.'),
  ),
}).describe('Updates a VPC link.')

export type UpdateVpcLinkRequest = typeof UpdateVpcLinkRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV2ApisHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApisResponseSchema['~standard'] },
})

export const putV2ApisHandler = defineHandler({
  query: {
    '~standard': type({
      'basepath?': 'string',
      'failOnWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
    })['~standard'],
  },
  response: { '~standard': ImportApiResponseSchema['~standard'] },
})

export const postV2ApisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateApiResponseSchema['~standard'] },
})

export const getV2DomainnamesDomainNameApimappingsHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApiMappingsResponseSchema['~standard'] },
})

export const postV2DomainnamesDomainNameApimappingsHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      apiId: type('string').describe('The identifier.'),
      'apiMappingKey?': type('string').describe(
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      ),
      stage: type('string').describe('A string with a length between [1-128].'),
    })['~standard'],
  },
  response: { '~standard': CreateApiMappingResponseSchema['~standard'] },
})

export const getV2ApisApiIdAuthorizersHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAuthorizersResponseSchema['~standard'] },
})

export const postV2ApisApiIdAuthorizersHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateAuthorizerResponseSchema['~standard'] },
})

export const getV2ApisApiIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDeploymentsResponseSchema['~standard'] },
})

export const postV2ApisApiIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string').describe('A string with a length between [0-1024].'),
      'stageName?': type('string').describe('A string with a length between [1-128].'),
    })['~standard'],
  },
  response: { '~standard': CreateDeploymentResponseSchema['~standard'] },
})

export const getV2DomainnamesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDomainNamesResponseSchema['~standard'] },
})

export const postV2DomainnamesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateDomainNameResponseSchema['~standard'] },
})

export const getV2ApisApiIdIntegrationsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetIntegrationsResponseSchema['~standard'] },
})

export const postV2ApisApiIdIntegrationsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'connectionId?': type('string').describe('A string with a length between [1-1024].'),
      'connectionType?': type("'INTERNET' | 'VPC_LINK'").describe('Represents a connection type.'),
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
    })['~standard'],
  },
  response: { '~standard': CreateIntegrationResultSchema['~standard'] },
})

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', integrationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetIntegrationResponsesResponseSchema['~standard'] },
})

export const postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', integrationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateIntegrationResponseResponseSchema['~standard'] },
})

export const getV2ApisApiIdModelsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetModelsResponseSchema['~standard'] },
})

export const postV2ApisApiIdModelsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'contentType?': type('string').describe('A string with a length between [1-256].'),
      'description?': type('string').describe('A string with a length between [0-1024].'),
      name: type('string').describe('A string with a length between [1-128].'),
      schema: type('string').describe('A string with a length between [0-32768].'),
    })['~standard'],
  },
  response: { '~standard': CreateModelResponseSchema['~standard'] },
})

export const getV2ApisApiIdRoutesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRoutesResponseSchema['~standard'] },
})

export const postV2ApisApiIdRoutesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateRouteResultSchema['~standard'] },
})

export const getV2ApisApiIdRoutesRouteIdRouteresponsesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', routeId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRouteResponsesResponseSchema['~standard'] },
})

export const postV2ApisApiIdRoutesRouteIdRouteresponsesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', routeId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateRouteResponseResponseSchema['~standard'] },
})

export const getV2ApisApiIdStagesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetStagesResponseSchema['~standard'] },
})

export const postV2ApisApiIdStagesHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateStageResponseSchema['~standard'] },
})

export const getV2VpclinksHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetVpcLinksResponseSchema['~standard'] },
})

export const postV2VpclinksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': CreateVpcLinkResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdStagesStageNameAccesslogsettingsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', stageName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV2ApisApiIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApiResponseSchema['~standard'] },
})

export const putV2ApisApiIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'basepath?': 'string',
      'failOnWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe('The OpenAPI definition. Supported only for HTTP APIs.'),
    })['~standard'],
  },
  response: { '~standard': ReimportApiResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': UpdateApiResponseSchema['~standard'] },
})

export const getV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: { '~standard': type({ apiMappingId: 'string', domainName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApiMappingResponseSchema['~standard'] },
})

export const deleteV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: { '~standard': type({ apiMappingId: 'string', domainName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: { '~standard': type({ apiMappingId: 'string', domainName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      apiId: type('string').describe('The identifier.'),
      'apiMappingKey?': type('string').describe(
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      ),
      'stage?': type('string').describe('A string with a length between [1-128].'),
    })['~standard'],
  },
  response: { '~standard': UpdateApiMappingResponseSchema['~standard'] },
})

export const getV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', authorizerId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAuthorizerResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', authorizerId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', authorizerId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': UpdateAuthorizerResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdCorsHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', deploymentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDeploymentResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', deploymentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', deploymentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string').describe('A string with a length between [0-1024].'),
    })['~standard'],
  },
  response: { '~standard': UpdateDeploymentResponseSchema['~standard'] },
})

export const getV2DomainnamesDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDomainNameResponseSchema['~standard'] },
})

export const deleteV2DomainnamesDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2DomainnamesDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': UpdateDomainNameResponseSchema['~standard'] },
})

export const getV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', integrationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetIntegrationResultSchema['~standard'] },
})

export const deleteV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', integrationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', integrationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'connectionId?': type('string').describe('A string with a length between [1-1024].'),
      'connectionType?': type("'INTERNET' | 'VPC_LINK'").describe('Represents a connection type.'),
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
    })['~standard'],
  },
  response: { '~standard': UpdateIntegrationResultSchema['~standard'] },
})

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        apiId: 'string',
        integrationId: 'string',
        integrationResponseId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetIntegrationResponseResponseSchema['~standard'] },
  })

export const deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        apiId: 'string',
        integrationId: 'string',
        integrationResponseId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        apiId: 'string',
        integrationId: 'string',
        integrationResponseId: 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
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
      })['~standard'],
    },
    response: { '~standard': UpdateIntegrationResponseResponseSchema['~standard'] },
  })

export const getV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', modelId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetModelResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', modelId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', modelId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'contentType?': type('string').describe('A string with a length between [1-256].'),
      'description?': type('string').describe('A string with a length between [0-1024].'),
      'name?': type('string').describe('A string with a length between [1-128].'),
      'schema?': type('string').describe('A string with a length between [0-32768].'),
    })['~standard'],
  },
  response: { '~standard': UpdateModelResponseSchema['~standard'] },
})

export const getV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', routeId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRouteResultSchema['~standard'] },
})

export const deleteV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', routeId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', routeId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': UpdateRouteResultSchema['~standard'] },
})

export const deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ apiId: 'string', requestParameterKey: 'string', routeId: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: {
    '~standard': type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRouteResponseResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: {
    '~standard': type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: {
    '~standard': type({ apiId: 'string', routeId: 'string', routeResponseId: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': UpdateRouteResponseResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyHandler = defineHandler({
  param: {
    '~standard': type({ apiId: 'string', routeKey: 'string', stageName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', stageName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetStageResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', stageName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', stageName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': UpdateStageResponseSchema['~standard'] },
})

export const getV2VpclinksVpcLinkIdHandler = defineHandler({
  param: { '~standard': type({ vpcLinkId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetVpcLinkResponseSchema['~standard'] },
})

export const deleteV2VpclinksVpcLinkIdHandler = defineHandler({
  param: { '~standard': type({ vpcLinkId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteVpcLinkResponseSchema['~standard'] },
})

export const patchV2VpclinksVpcLinkIdHandler = defineHandler({
  param: { '~standard': type({ vpcLinkId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('A string with a length between [1-128].'),
    })['~standard'],
  },
  response: { '~standard': UpdateVpcLinkResponseSchema['~standard'] },
})

export const getV2ApisApiIdExportsSpecificationOutputTypeHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', specification: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'exportVersion?': 'string',
      'includeExtensions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      outputType: 'string',
      'stageName?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportApiResponseSchema['~standard'] },
})

export const deleteV2ApisApiIdStagesStageNameCacheAuthorizersHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', stageName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV2ApisApiIdModelsModelIdTemplateHandler = defineHandler({
  param: { '~standard': type({ apiId: 'string', modelId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetModelTemplateResponseSchema['~standard'] },
})

export const getV2TagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTagsResponseSchema['~standard'] },
})

export const postV2TagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tags?': type({ '[string]': StringWithLengthBetween1And1600Schema }).describe(
        'Represents a collection of tags associated with the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteV2TagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
