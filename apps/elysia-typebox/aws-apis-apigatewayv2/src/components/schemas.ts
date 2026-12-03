import { t } from 'elysia'

export const StringSchema = t.String()

export const BooleanSchema = t.Boolean()

export const IdSchema = t.String({ description: 'The identifier.' })

export const SelectionExpressionSchema = t.String({
  description:
    'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
})

export const CorsHeaderListSchema = t.Array(StringSchema, {
  description: 'Represents a collection of allowed headers. Supported only for HTTP APIs.',
})

export const StringWithLengthBetween1And64Schema = t.String({
  description: 'A string with a length between [1-64].',
})

export const CorsMethodListSchema = t.Array(StringWithLengthBetween1And64Schema, {
  description: 'Represents a collection of methods. Supported only for HTTP APIs.',
})

export const CorsOriginListSchema = t.Array(StringSchema, {
  description: 'Represents a collection of origins. Supported only for HTTP APIs.',
})

export const IntegerWithLengthBetweenMinus1And86400Schema = t.Integer({
  minimum: -1,
  maximum: 86400,
  description: 'An integer with a value between -1 and 86400. Supported only for HTTP APIs.',
})

export const CorsSchema = t.Object(
  {
    AllowCredentials: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowHeaders: t.Optional(t.Intersect([CorsHeaderListSchema, t.Unknown()])),
    AllowMethods: t.Optional(t.Intersect([CorsMethodListSchema, t.Unknown()])),
    AllowOrigins: t.Optional(t.Intersect([CorsOriginListSchema, t.Unknown()])),
    ExposeHeaders: t.Optional(t.Intersect([CorsHeaderListSchema, t.Unknown()])),
    MaxAge: t.Optional(t.Intersect([IntegerWithLengthBetweenMinus1And86400Schema, t.Unknown()])),
  },
  {
    description:
      'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
  },
)

export const TimestampIso8601Schema = t.Date()

export const StringWithLengthBetween0And1024Schema = t.String({
  description: 'A string with a length between [0-1024].',
})

export const ListOfStringSchema = t.Array(StringSchema)

export const StringWithLengthBetween1And128Schema = t.String({
  description: 'A string with a length between [1-128].',
})

export const ProtocolTypeSchema = t.UnionEnum(['WEBSOCKET', 'HTTP'], {
  description: 'Represents a protocol type.',
  default: undefined,
})

export const StringWithLengthBetween1And1600Schema = t.String({
  description: 'A string with a length between [0-1600].',
})

export const TagsSchema = t.Record(t.String(), StringWithLengthBetween1And1600Schema, {
  description: 'Represents a collection of tags associated with the resource.',
})

export const CreateApiResponseSchema = t.Object({
  ApiEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ImportInfo: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  ProtocolType: t.Optional(t.Intersect([ProtocolTypeSchema, t.Unknown()])),
  RouteSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const SelectionKeySchema = t.String({
  description:
    'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
})

export const CreateApiMappingResponseSchema = t.Object({
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiMappingId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiMappingKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  Stage: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const ArnSchema = t.String({ description: 'Represents an Amazon Resource Name (ARN).' })

export const IntegerWithLengthBetween0And3600Schema = t.Integer({
  minimum: 0,
  maximum: 3600,
  description: 'An integer with a value between [0-3600].',
})

export const AuthorizerTypeSchema = t.UnionEnum(['REQUEST', 'JWT'], {
  description:
    'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
  default: undefined,
})

export const UriWithLengthBetween1And2048Schema = t.String({
  description: 'A string representation of a URI with a length between [1-2048].',
})

export const IdentitySourceListSchema = t.Array(StringSchema, {
  description:
    'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
})

export const JWTConfigurationSchema = t.Object(
  {
    Audience: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  },
  {
    description:
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
  },
)

export const CreateAuthorizerResponseSchema = t.Object({
  AuthorizerCredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  AuthorizerPayloadFormatVersion: t.Optional(
    t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
  ),
  AuthorizerResultTtlInSeconds: t.Optional(
    t.Intersect([IntegerWithLengthBetween0And3600Schema, t.Unknown()]),
  ),
  AuthorizerType: t.Optional(t.Intersect([AuthorizerTypeSchema, t.Unknown()])),
  AuthorizerUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  EnableSimpleResponses: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  IdentitySource: t.Optional(t.Intersect([IdentitySourceListSchema, t.Unknown()])),
  IdentityValidationExpression: t.Optional(
    t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
  ),
  JwtConfiguration: t.Optional(t.Intersect([JWTConfigurationSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const DeploymentStatusSchema = t.UnionEnum(['PENDING', 'FAILED', 'DEPLOYED'], {
  description: 'Represents a deployment status.',
  default: undefined,
})

export const CreateDeploymentResponseSchema = t.Object({
  AutoDeployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  DeploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
  DeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
})

export const StringWithLengthBetween1And512Schema = t.String({
  description: 'A string with a length between [1-512].',
})

export const DomainNameStatusSchema = t.UnionEnum(
  ['AVAILABLE', 'UPDATING', 'PENDING_CERTIFICATE_REIMPORT', 'PENDING_OWNERSHIP_VERIFICATION'],
  {
    description:
      'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
    default: undefined,
  },
)

export const EndpointTypeSchema = t.UnionEnum(['REGIONAL', 'EDGE'], {
  description: 'Represents an endpoint type.',
  default: undefined,
})

export const SecurityPolicySchema = t.UnionEnum(['TLS_1_0', 'TLS_1_2'], {
  description:
    'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
  default: undefined,
})

export const DomainNameConfigurationSchema = t.Object(
  {
    ApiGatewayDomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CertificateName: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
    CertificateUploadDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    DomainNameStatus: t.Optional(t.Intersect([DomainNameStatusSchema, t.Unknown()])),
    DomainNameStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    HostedZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityPolicy: t.Optional(t.Intersect([SecurityPolicySchema, t.Unknown()])),
    OwnershipVerificationCertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'The domain name configuration.' },
)

export const DomainNameConfigurationsSchema = t.Array(DomainNameConfigurationSchema, {
  description: 'The domain name configurations.',
})

export const MutualTlsAuthenticationSchema = t.Object({
  TruststoreUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  TruststoreVersion: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  TruststoreWarnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const CreateDomainNameResponseSchema = t.Object({
  ApiMappingSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()])),
  DomainNameConfigurations: t.Optional(t.Intersect([DomainNameConfigurationsSchema, t.Unknown()])),
  MutualTlsAuthentication: t.Optional(t.Intersect([MutualTlsAuthenticationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const StringWithLengthBetween1And1024Schema = t.String({
  description: 'A string with a length between [1-1024].',
})

export const ConnectionTypeSchema = t.UnionEnum(['INTERNET', 'VPC_LINK'], {
  description: 'Represents a connection type.',
  default: undefined,
})

export const ContentHandlingStrategySchema = t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
  description:
    'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
  default: undefined,
})

export const IntegrationTypeSchema = t.UnionEnum(
  ['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'],
  { description: 'Represents an API method integration type.', default: undefined },
)

export const PassthroughBehaviorSchema = t.UnionEnum(
  ['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'],
  {
    description:
      'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
    default: undefined,
  },
)

export const IntegrationParametersSchema = t.Record(
  t.String(),
  StringWithLengthBetween1And512Schema,
  {
    description:
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
  },
)

export const StringWithLengthBetween0And32KSchema = t.String({
  description: 'A string with a length between [0-32768].',
})

export const TemplateMapSchema = t.Record(t.String(), StringWithLengthBetween0And32KSchema, {
  description:
    'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
})

export const ResponseParametersSchema = t.Record(t.String(), IntegrationParametersSchema, {
  description:
    'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
})

export const IntegerWithLengthBetween50And30000Schema = t.Integer({
  minimum: 50,
  maximum: 30000,
  description: 'An integer with a value between [50-30000].',
})

export const TlsConfigSchema = t.Object(
  {
    ServerNameToVerify: t.Optional(
      t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()]),
    ),
  },
  {
    description:
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
  },
)

export const CreateIntegrationResultSchema = t.Object({
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ConnectionId: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
  ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
  ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  IntegrationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  IntegrationMethod: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  IntegrationResponseSelectionExpression: t.Optional(
    t.Intersect([SelectionExpressionSchema, t.Unknown()]),
  ),
  IntegrationSubtype: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  IntegrationType: t.Optional(t.Intersect([IntegrationTypeSchema, t.Unknown()])),
  IntegrationUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  PassthroughBehavior: t.Optional(t.Intersect([PassthroughBehaviorSchema, t.Unknown()])),
  PayloadFormatVersion: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  RequestParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
  RequestTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([ResponseParametersSchema, t.Unknown()])),
  TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  TimeoutInMillis: t.Optional(t.Intersect([IntegerWithLengthBetween50And30000Schema, t.Unknown()])),
  TlsConfig: t.Optional(t.Intersect([TlsConfigSchema, t.Unknown()])),
})

export const CreateIntegrationResponseResponseSchema = t.Object({
  ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  IntegrationResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  IntegrationResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
  ResponseTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
  TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
})

export const StringWithLengthBetween1And256Schema = t.String({
  description: 'A string with a length between [1-256].',
})

export const CreateModelResponseSchema = t.Object({
  ContentType: t.Optional(t.Intersect([StringWithLengthBetween1And256Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  ModelId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([StringWithLengthBetween0And32KSchema, t.Unknown()])),
})

export const AuthorizationScopesSchema = t.Array(StringWithLengthBetween1And64Schema, {
  description:
    'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
})

export const AuthorizationTypeSchema = t.UnionEnum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'], {
  description:
    'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
  default: undefined,
})

export const RouteModelsSchema = t.Record(t.String(), StringWithLengthBetween1And128Schema, {
  description: 'The route models.',
})

export const ParameterConstraintsSchema = t.Object(
  { Required: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Validation constraints imposed on parameters of a request (path, query string, headers).',
  },
)

export const RouteParametersSchema = t.Record(t.String(), ParameterConstraintsSchema, {
  description: 'The route parameters.',
})

export const CreateRouteResultSchema = t.Object({
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AuthorizationScopes: t.Optional(t.Intersect([AuthorizationScopesSchema, t.Unknown()])),
  AuthorizationType: t.Optional(t.Intersect([AuthorizationTypeSchema, t.Unknown()])),
  AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  OperationName: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  RequestModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
  RequestParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
  RouteId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  RouteKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  RouteResponseSelectionExpression: t.Optional(
    t.Intersect([SelectionExpressionSchema, t.Unknown()]),
  ),
  Target: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const CreateRouteResponseResponseSchema = t.Object({
  ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  ResponseModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
  RouteResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  RouteResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
})

export const AccessLogSettingsSchema = t.Object(
  {
    DestinationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
  },
  { description: 'Settings for logging access in a stage.' },
)

export const LoggingLevelSchema = t.UnionEnum(['ERROR', 'INFO', 'OFF'], {
  description: 'The logging level.',
  default: undefined,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DoubleSchema = t.Number({ format: 'double' })

export const RouteSettingsSchema = t.Object(
  {
    DataTraceEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DetailedMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LoggingLevel: t.Optional(t.Intersect([LoggingLevelSchema, t.Unknown()])),
    ThrottlingBurstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ThrottlingRateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of route settings.' },
)

export const RouteSettingsMapSchema = t.Record(t.String(), RouteSettingsSchema, {
  description: 'The route settings map.',
})

export const StringWithLengthBetween0And2048Schema = t.String({
  description: 'A string with a length between [0-2048].',
})

export const StageVariablesMapSchema = t.Record(t.String(), StringWithLengthBetween0And2048Schema, {
  description: 'The stage variable map.',
})

export const CreateStageResponseSchema = t.Object({
  AccessLogSettings: t.Optional(t.Intersect([AccessLogSettingsSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AutoDeploy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ClientCertificateId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  DefaultRouteSettings: t.Optional(t.Intersect([RouteSettingsSchema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  LastDeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  RouteSettings: t.Optional(t.Intersect([RouteSettingsMapSchema, t.Unknown()])),
  StageName: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  StageVariables: t.Optional(t.Intersect([StageVariablesMapSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const SecurityGroupIdListSchema = t.Array(StringSchema, {
  description: 'A list of security group IDs for the VPC link.',
})

export const SubnetIdListSchema = t.Array(StringSchema, {
  description: 'A list of subnet IDs to include in the VPC link.',
})

export const VpcLinkStatusSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'DELETING', 'FAILED', 'INACTIVE'],
  { description: 'The status of the VPC link.', default: undefined },
)

export const VpcLinkVersionSchema = t.Literal('V2', { description: 'The version of the VPC link.' })

export const CreateVpcLinkResponseSchema = t.Object({
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
  SubnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  VpcLinkId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  VpcLinkStatus: t.Optional(t.Intersect([VpcLinkStatusSchema, t.Unknown()])),
  VpcLinkStatusMessage: t.Optional(
    t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
  ),
  VpcLinkVersion: t.Optional(t.Intersect([VpcLinkVersionSchema, t.Unknown()])),
})

export const DeleteVpcLinkResponseSchema = t.Object({})

export const ExportedApiSchema = t.String({
  description:
    'Represents an exported definition of an API in a particular output format, for example, YAML. The API is serialized to the requested specification, for example, OpenAPI 3.0.',
})

export const ExportApiResponseSchema = t.Object({ body: t.Optional(ExportedApiSchema) })

export const GetApiResponseSchema = t.Object({
  ApiEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ImportInfo: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  ProtocolType: t.Optional(t.Intersect([ProtocolTypeSchema, t.Unknown()])),
  RouteSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const GetApiMappingResponseSchema = t.Object({
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiMappingId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiMappingKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  Stage: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const ApiMappingSchema = t.Object(
  {
    ApiId: t.Intersect([IdSchema, t.Unknown()]),
    ApiMappingId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ApiMappingKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
    Stage: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
  },
  { description: 'Represents an API mapping.' },
)

export const ListOfApiMappingSchema = t.Array(ApiMappingSchema)

export const NextTokenSchema = t.String({
  description:
    'The next page of elements from this collection. Not valid for the last element of the collection.',
})

export const GetApiMappingsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfApiMappingSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ApiSchema = t.Object(
  {
    ApiEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ImportInfo: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    ProtocolType: t.Intersect([ProtocolTypeSchema, t.Unknown()]),
    RouteSelectionExpression: t.Intersect([SelectionExpressionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
    Warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'Represents an API.' },
)

export const ListOfApiSchema = t.Array(ApiSchema)

export const GetApisResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfApiSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetAuthorizerResponseSchema = t.Object({
  AuthorizerCredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  AuthorizerPayloadFormatVersion: t.Optional(
    t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
  ),
  AuthorizerResultTtlInSeconds: t.Optional(
    t.Intersect([IntegerWithLengthBetween0And3600Schema, t.Unknown()]),
  ),
  AuthorizerType: t.Optional(t.Intersect([AuthorizerTypeSchema, t.Unknown()])),
  AuthorizerUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  EnableSimpleResponses: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  IdentitySource: t.Optional(t.Intersect([IdentitySourceListSchema, t.Unknown()])),
  IdentityValidationExpression: t.Optional(
    t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
  ),
  JwtConfiguration: t.Optional(t.Intersect([JWTConfigurationSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const AuthorizerSchema = t.Object(
  {
    AuthorizerCredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    AuthorizerPayloadFormatVersion: t.Optional(
      t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
    ),
    AuthorizerResultTtlInSeconds: t.Optional(
      t.Intersect([IntegerWithLengthBetween0And3600Schema, t.Unknown()]),
    ),
    AuthorizerType: t.Optional(t.Intersect([AuthorizerTypeSchema, t.Unknown()])),
    AuthorizerUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    EnableSimpleResponses: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdentitySource: t.Optional(t.Intersect([IdentitySourceListSchema, t.Unknown()])),
    IdentityValidationExpression: t.Optional(
      t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
    ),
    JwtConfiguration: t.Optional(t.Intersect([JWTConfigurationSchema, t.Unknown()])),
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
  },
  { description: 'Represents an authorizer.' },
)

export const ListOfAuthorizerSchema = t.Array(AuthorizerSchema)

export const GetAuthorizersResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfAuthorizerSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetDeploymentResponseSchema = t.Object({
  AutoDeployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  DeploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
  DeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
})

export const DeploymentSchema = t.Object(
  {
    AutoDeployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    DeploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    DeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  },
  {
    description:
      'An immutable representation of an API that can be called by users. A Deployment must be associated with a Stage for it to be callable over the internet.',
  },
)

export const ListOfDeploymentSchema = t.Array(DeploymentSchema)

export const GetDeploymentsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfDeploymentSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetDomainNameResponseSchema = t.Object({
  ApiMappingSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()])),
  DomainNameConfigurations: t.Optional(t.Intersect([DomainNameConfigurationsSchema, t.Unknown()])),
  MutualTlsAuthentication: t.Optional(t.Intersect([MutualTlsAuthenticationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DomainNameSchema = t.Object(
  {
    ApiMappingSelectionExpression: t.Optional(
      t.Intersect([SelectionExpressionSchema, t.Unknown()]),
    ),
    DomainName: t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()]),
    DomainNameConfigurations: t.Optional(
      t.Intersect([DomainNameConfigurationsSchema, t.Unknown()]),
    ),
    MutualTlsAuthentication: t.Optional(t.Intersect([MutualTlsAuthenticationSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Represents a domain name.' },
)

export const ListOfDomainNameSchema = t.Array(DomainNameSchema)

export const GetDomainNamesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfDomainNameSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetIntegrationResultSchema = t.Object({
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ConnectionId: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
  ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
  ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  IntegrationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  IntegrationMethod: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  IntegrationResponseSelectionExpression: t.Optional(
    t.Intersect([SelectionExpressionSchema, t.Unknown()]),
  ),
  IntegrationSubtype: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  IntegrationType: t.Optional(t.Intersect([IntegrationTypeSchema, t.Unknown()])),
  IntegrationUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  PassthroughBehavior: t.Optional(t.Intersect([PassthroughBehaviorSchema, t.Unknown()])),
  PayloadFormatVersion: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  RequestParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
  RequestTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([ResponseParametersSchema, t.Unknown()])),
  TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  TimeoutInMillis: t.Optional(t.Intersect([IntegerWithLengthBetween50And30000Schema, t.Unknown()])),
  TlsConfig: t.Optional(t.Intersect([TlsConfigSchema, t.Unknown()])),
})

export const GetIntegrationResponseResponseSchema = t.Object({
  ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  IntegrationResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  IntegrationResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
  ResponseTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
  TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
})

export const IntegrationResponseSchema = t.Object(
  {
    ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    IntegrationResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    IntegrationResponseKey: t.Intersect([SelectionKeySchema, t.Unknown()]),
    ResponseParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
    ResponseTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
    TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  },
  { description: 'Represents an integration response.' },
)

export const ListOfIntegrationResponseSchema = t.Array(IntegrationResponseSchema)

export const GetIntegrationResponsesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfIntegrationResponseSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IntegrationSchema = t.Object(
  {
    ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ConnectionId: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
    ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    IntegrationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    IntegrationMethod: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
    IntegrationResponseSelectionExpression: t.Optional(
      t.Intersect([SelectionExpressionSchema, t.Unknown()]),
    ),
    IntegrationSubtype: t.Optional(
      t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    ),
    IntegrationType: t.Optional(t.Intersect([IntegrationTypeSchema, t.Unknown()])),
    IntegrationUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    PassthroughBehavior: t.Optional(t.Intersect([PassthroughBehaviorSchema, t.Unknown()])),
    PayloadFormatVersion: t.Optional(
      t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
    ),
    RequestParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
    RequestTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
    ResponseParameters: t.Optional(t.Intersect([ResponseParametersSchema, t.Unknown()])),
    TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    TimeoutInMillis: t.Optional(
      t.Intersect([IntegerWithLengthBetween50And30000Schema, t.Unknown()]),
    ),
    TlsConfig: t.Optional(t.Intersect([TlsConfigSchema, t.Unknown()])),
  },
  { description: 'Represents an integration.' },
)

export const ListOfIntegrationSchema = t.Array(IntegrationSchema)

export const GetIntegrationsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfIntegrationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetModelResponseSchema = t.Object({
  ContentType: t.Optional(t.Intersect([StringWithLengthBetween1And256Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  ModelId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([StringWithLengthBetween0And32KSchema, t.Unknown()])),
})

export const GetModelTemplateResponseSchema = t.Object({
  Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModelSchema = t.Object(
  {
    ContentType: t.Optional(t.Intersect([StringWithLengthBetween1And256Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    ModelId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    Schema: t.Optional(t.Intersect([StringWithLengthBetween0And32KSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a data model for an API. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html">Create Models and Mapping Templates for Request and Response Mappings</a>.',
  },
)

export const ListOfModelSchema = t.Array(ModelSchema)

export const GetModelsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfModelSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetRouteResultSchema = t.Object({
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AuthorizationScopes: t.Optional(t.Intersect([AuthorizationScopesSchema, t.Unknown()])),
  AuthorizationType: t.Optional(t.Intersect([AuthorizationTypeSchema, t.Unknown()])),
  AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  OperationName: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  RequestModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
  RequestParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
  RouteId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  RouteKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  RouteResponseSelectionExpression: t.Optional(
    t.Intersect([SelectionExpressionSchema, t.Unknown()]),
  ),
  Target: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const GetRouteResponseResponseSchema = t.Object({
  ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  ResponseModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
  RouteResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  RouteResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
})

export const RouteResponseSchema = t.Object(
  {
    ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    ResponseModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
    ResponseParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
    RouteResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    RouteResponseKey: t.Intersect([SelectionKeySchema, t.Unknown()]),
  },
  { description: 'Represents a route response.' },
)

export const ListOfRouteResponseSchema = t.Array(RouteResponseSchema)

export const GetRouteResponsesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfRouteResponseSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RouteSchema = t.Object(
  {
    ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ApiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AuthorizationScopes: t.Optional(t.Intersect([AuthorizationScopesSchema, t.Unknown()])),
    AuthorizationType: t.Optional(t.Intersect([AuthorizationTypeSchema, t.Unknown()])),
    AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    OperationName: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
    RequestModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
    RequestParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
    RouteId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    RouteKey: t.Intersect([SelectionKeySchema, t.Unknown()]),
    RouteResponseSelectionExpression: t.Optional(
      t.Intersect([SelectionExpressionSchema, t.Unknown()]),
    ),
    Target: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  },
  { description: 'Represents a route.' },
)

export const ListOfRouteSchema = t.Array(RouteSchema)

export const GetRoutesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfRouteSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetStageResponseSchema = t.Object({
  AccessLogSettings: t.Optional(t.Intersect([AccessLogSettingsSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AutoDeploy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ClientCertificateId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  DefaultRouteSettings: t.Optional(t.Intersect([RouteSettingsSchema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  LastDeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  RouteSettings: t.Optional(t.Intersect([RouteSettingsMapSchema, t.Unknown()])),
  StageName: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  StageVariables: t.Optional(t.Intersect([StageVariablesMapSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const StageSchema = t.Object(
  {
    AccessLogSettings: t.Optional(t.Intersect([AccessLogSettingsSchema, t.Unknown()])),
    ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoDeploy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientCertificateId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    DefaultRouteSettings: t.Optional(t.Intersect([RouteSettingsSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    LastDeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    RouteSettings: t.Optional(t.Intersect([RouteSettingsMapSchema, t.Unknown()])),
    StageName: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    StageVariables: t.Optional(t.Intersect([StageVariablesMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Represents an API stage.' },
)

export const ListOfStageSchema = t.Array(StageSchema)

export const GetStagesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfStageSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const GetVpcLinkResponseSchema = t.Object({
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
  SubnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  VpcLinkId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  VpcLinkStatus: t.Optional(t.Intersect([VpcLinkStatusSchema, t.Unknown()])),
  VpcLinkStatusMessage: t.Optional(
    t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
  ),
  VpcLinkVersion: t.Optional(t.Intersect([VpcLinkVersionSchema, t.Unknown()])),
})

export const VpcLinkSchema = t.Object(
  {
    CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdListSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    VpcLinkId: t.Intersect([IdSchema, t.Unknown()]),
    VpcLinkStatus: t.Optional(t.Intersect([VpcLinkStatusSchema, t.Unknown()])),
    VpcLinkStatusMessage: t.Optional(
      t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
    ),
    VpcLinkVersion: t.Optional(t.Intersect([VpcLinkVersionSchema, t.Unknown()])),
  },
  { description: 'Represents a VPC link.' },
)

export const ListOfVpcLinkSchema = t.Array(VpcLinkSchema)

export const GetVpcLinksResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfVpcLinkSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ImportApiResponseSchema = t.Object({
  ApiEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ImportInfo: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  ProtocolType: t.Optional(t.Intersect([ProtocolTypeSchema, t.Unknown()])),
  RouteSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const ReimportApiResponseSchema = t.Object({
  ApiEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ImportInfo: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  ProtocolType: t.Optional(t.Intersect([ProtocolTypeSchema, t.Unknown()])),
  RouteSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UpdateApiResponseSchema = t.Object({
  ApiEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ImportInfo: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  ProtocolType: t.Optional(t.Intersect([ProtocolTypeSchema, t.Unknown()])),
  RouteSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const UpdateApiMappingResponseSchema = t.Object({
  ApiId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiMappingId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ApiMappingKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  Stage: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const UpdateAuthorizerResponseSchema = t.Object({
  AuthorizerCredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  AuthorizerPayloadFormatVersion: t.Optional(
    t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
  ),
  AuthorizerResultTtlInSeconds: t.Optional(
    t.Intersect([IntegerWithLengthBetween0And3600Schema, t.Unknown()]),
  ),
  AuthorizerType: t.Optional(t.Intersect([AuthorizerTypeSchema, t.Unknown()])),
  AuthorizerUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  EnableSimpleResponses: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  IdentitySource: t.Optional(t.Intersect([IdentitySourceListSchema, t.Unknown()])),
  IdentityValidationExpression: t.Optional(
    t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
  ),
  JwtConfiguration: t.Optional(t.Intersect([JWTConfigurationSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const UpdateDeploymentResponseSchema = t.Object({
  AutoDeployed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  DeploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
  DeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
})

export const UpdateDomainNameResponseSchema = t.Object({
  ApiMappingSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()])),
  DomainNameConfigurations: t.Optional(t.Intersect([DomainNameConfigurationsSchema, t.Unknown()])),
  MutualTlsAuthentication: t.Optional(t.Intersect([MutualTlsAuthenticationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateIntegrationResultSchema = t.Object({
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ConnectionId: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
  ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
  ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  IntegrationId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  IntegrationMethod: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  IntegrationResponseSelectionExpression: t.Optional(
    t.Intersect([SelectionExpressionSchema, t.Unknown()]),
  ),
  IntegrationSubtype: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  IntegrationType: t.Optional(t.Intersect([IntegrationTypeSchema, t.Unknown()])),
  IntegrationUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  PassthroughBehavior: t.Optional(t.Intersect([PassthroughBehaviorSchema, t.Unknown()])),
  PayloadFormatVersion: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  RequestParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
  RequestTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([ResponseParametersSchema, t.Unknown()])),
  TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  TimeoutInMillis: t.Optional(t.Intersect([IntegerWithLengthBetween50And30000Schema, t.Unknown()])),
  TlsConfig: t.Optional(t.Intersect([TlsConfigSchema, t.Unknown()])),
})

export const UpdateIntegrationResponseResponseSchema = t.Object({
  ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  IntegrationResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  IntegrationResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
  ResponseTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
  TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
})

export const UpdateModelResponseSchema = t.Object({
  ContentType: t.Optional(t.Intersect([StringWithLengthBetween1And256Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  ModelId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([StringWithLengthBetween0And32KSchema, t.Unknown()])),
})

export const UpdateRouteResultSchema = t.Object({
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ApiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AuthorizationScopes: t.Optional(t.Intersect([AuthorizationScopesSchema, t.Unknown()])),
  AuthorizationType: t.Optional(t.Intersect([AuthorizationTypeSchema, t.Unknown()])),
  AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  OperationName: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  RequestModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
  RequestParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
  RouteId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  RouteKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  RouteResponseSelectionExpression: t.Optional(
    t.Intersect([SelectionExpressionSchema, t.Unknown()]),
  ),
  Target: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
})

export const UpdateRouteResponseResponseSchema = t.Object({
  ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  ResponseModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
  ResponseParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
  RouteResponseId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  RouteResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
})

export const UpdateStageResponseSchema = t.Object({
  AccessLogSettings: t.Optional(t.Intersect([AccessLogSettingsSchema, t.Unknown()])),
  ApiGatewayManaged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AutoDeploy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ClientCertificateId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  DefaultRouteSettings: t.Optional(t.Intersect([RouteSettingsSchema, t.Unknown()])),
  DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
  LastDeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LastUpdatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  RouteSettings: t.Optional(t.Intersect([RouteSettingsMapSchema, t.Unknown()])),
  StageName: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  StageVariables: t.Optional(t.Intersect([StageVariablesMapSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateVpcLinkResponseSchema = t.Object({
  CreatedDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
  SubnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  VpcLinkId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  VpcLinkStatus: t.Optional(t.Intersect([VpcLinkStatusSchema, t.Unknown()])),
  VpcLinkStatusMessage: t.Optional(
    t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
  ),
  VpcLinkVersion: t.Optional(t.Intersect([VpcLinkVersionSchema, t.Unknown()])),
})

export const CreateApiMappingRequestSchema = t.Object(
  {
    ApiId: t.Intersect([IdSchema, t.Unknown()]),
    ApiMappingKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
    Stage: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
  },
  {
    title: 'CreateApiMappingRequest',
    description: 'Creates a new ApiMapping resource to represent an API mapping.',
  },
)

export const CreateApiRequestSchema = t.Object(
  {
    ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
    CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    ProtocolType: t.Intersect([ProtocolTypeSchema, t.Unknown()]),
    RouteKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
    RouteSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  },
  { title: 'CreateApiRequest', description: 'Creates a new Api resource to represent an API.' },
)

export const CreateAuthorizerRequestSchema = t.Object(
  {
    AuthorizerCredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AuthorizerPayloadFormatVersion: t.Optional(
      t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
    ),
    AuthorizerResultTtlInSeconds: t.Optional(
      t.Intersect([IntegerWithLengthBetween0And3600Schema, t.Unknown()]),
    ),
    AuthorizerType: t.Intersect([AuthorizerTypeSchema, t.Unknown()]),
    AuthorizerUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    EnableSimpleResponses: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdentitySource: t.Intersect([IdentitySourceListSchema, t.Unknown()]),
    IdentityValidationExpression: t.Optional(
      t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
    ),
    JwtConfiguration: t.Optional(t.Intersect([JWTConfigurationSchema, t.Unknown()])),
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
  },
  {
    title: 'CreateAuthorizerRequest',
    description: 'Creates a new Authorizer resource to represent an authorizer.',
  },
)

export const CreateDeploymentRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    StageName: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  },
  {
    title: 'CreateDeploymentRequest',
    description: 'Creates a new Deployment resource to represent a deployment.',
  },
)

export const MutualTlsAuthenticationInputSchema = t.Object({
  TruststoreUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
  TruststoreVersion: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
})

export const CreateDomainNameRequestSchema = t.Object(
  {
    DomainName: t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()]),
    DomainNameConfigurations: t.Optional(
      t.Intersect([DomainNameConfigurationsSchema, t.Unknown()]),
    ),
    MutualTlsAuthentication: t.Optional(
      t.Intersect([MutualTlsAuthenticationInputSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreateDomainNameRequest',
    description: 'Creates a new DomainName resource to represent a domain name.',
  },
)

export const TlsConfigInputSchema = t.Object(
  {
    ServerNameToVerify: t.Optional(
      t.Intersect([StringWithLengthBetween1And512Schema, t.Unknown()]),
    ),
  },
  {
    description:
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
  },
)

export const CreateIntegrationRequestSchema = t.Object(
  {
    ConnectionId: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
    ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    IntegrationMethod: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
    IntegrationSubtype: t.Optional(
      t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    ),
    IntegrationType: t.Intersect([IntegrationTypeSchema, t.Unknown()]),
    IntegrationUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    PassthroughBehavior: t.Optional(t.Intersect([PassthroughBehaviorSchema, t.Unknown()])),
    PayloadFormatVersion: t.Optional(
      t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
    ),
    RequestParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
    RequestTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
    ResponseParameters: t.Optional(t.Intersect([ResponseParametersSchema, t.Unknown()])),
    TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    TimeoutInMillis: t.Optional(
      t.Intersect([IntegerWithLengthBetween50And30000Schema, t.Unknown()]),
    ),
    TlsConfig: t.Optional(t.Intersect([TlsConfigInputSchema, t.Unknown()])),
  },
  {
    title: 'CreateIntegrationRequest',
    description: 'Creates a new Integration resource to represent an integration.',
  },
)

export const CreateIntegrationResponseRequestSchema = t.Object(
  {
    ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    IntegrationResponseKey: t.Intersect([SelectionKeySchema, t.Unknown()]),
    ResponseParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
    ResponseTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
    TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  },
  {
    title: 'CreateIntegrationResponseRequest',
    description: 'Creates a new IntegrationResponse resource to represent an integration response.',
  },
)

export const CreateModelRequestSchema = t.Object(
  {
    ContentType: t.Optional(t.Intersect([StringWithLengthBetween1And256Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    Schema: t.Intersect([StringWithLengthBetween0And32KSchema, t.Unknown()]),
  },
  { title: 'CreateModelRequest', description: 'Creates a new Model.' },
)

export const CreateRouteRequestSchema = t.Object(
  {
    ApiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AuthorizationScopes: t.Optional(t.Intersect([AuthorizationScopesSchema, t.Unknown()])),
    AuthorizationType: t.Optional(t.Intersect([AuthorizationTypeSchema, t.Unknown()])),
    AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    OperationName: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
    RequestModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
    RequestParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
    RouteKey: t.Intersect([SelectionKeySchema, t.Unknown()]),
    RouteResponseSelectionExpression: t.Optional(
      t.Intersect([SelectionExpressionSchema, t.Unknown()]),
    ),
    Target: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  },
  {
    title: 'CreateRouteRequest',
    description: 'Creates a new Route resource to represent a route.',
  },
)

export const CreateRouteResponseRequestSchema = t.Object(
  {
    ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    ResponseModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
    ResponseParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
    RouteResponseKey: t.Intersect([SelectionKeySchema, t.Unknown()]),
  },
  {
    title: 'CreateRouteResponseRequest',
    description: 'Creates a new RouteResponse resource to represent a route response.',
  },
)

export const CreateStageRequestSchema = t.Object(
  {
    AccessLogSettings: t.Optional(t.Intersect([AccessLogSettingsSchema, t.Unknown()])),
    AutoDeploy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientCertificateId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    DefaultRouteSettings: t.Optional(t.Intersect([RouteSettingsSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    RouteSettings: t.Optional(t.Intersect([RouteSettingsMapSchema, t.Unknown()])),
    StageName: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    StageVariables: t.Optional(t.Intersect([StageVariablesMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreateStageRequest',
    description: 'Creates a new Stage resource to represent a stage.',
  },
)

export const CreateVpcLinkRequestSchema = t.Object(
  {
    Name: t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateVpcLinkRequest', description: 'Creates a VPC link' },
)

export const DeleteAccessLogSettingsRequestSchema = t.Object(
  {},
  { title: 'DeleteAccessLogSettingsRequest' },
)

export const DeleteApiMappingRequestSchema = t.Object({}, { title: 'DeleteApiMappingRequest' })

export const DeleteApiRequestSchema = t.Object({}, { title: 'DeleteApiRequest' })

export const DeleteAuthorizerRequestSchema = t.Object({}, { title: 'DeleteAuthorizerRequest' })

export const DeleteCorsConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteCorsConfigurationRequest' },
)

export const DeleteDeploymentRequestSchema = t.Object({}, { title: 'DeleteDeploymentRequest' })

export const DeleteDomainNameRequestSchema = t.Object({}, { title: 'DeleteDomainNameRequest' })

export const DeleteIntegrationRequestSchema = t.Object({}, { title: 'DeleteIntegrationRequest' })

export const DeleteIntegrationResponseRequestSchema = t.Object(
  {},
  { title: 'DeleteIntegrationResponseRequest' },
)

export const DeleteModelRequestSchema = t.Object({}, { title: 'DeleteModelRequest' })

export const DeleteRouteRequestSchema = t.Object({}, { title: 'DeleteRouteRequest' })

export const DeleteRouteRequestParameterRequestSchema = t.Object(
  {},
  { title: 'DeleteRouteRequestParameterRequest' },
)

export const DeleteRouteResponseRequestSchema = t.Object(
  {},
  { title: 'DeleteRouteResponseRequest' },
)

export const DeleteRouteSettingsRequestSchema = t.Object(
  {},
  { title: 'DeleteRouteSettingsRequest' },
)

export const DeleteStageRequestSchema = t.Object({}, { title: 'DeleteStageRequest' })

export const DeleteVpcLinkRequestSchema = t.Object({}, { title: 'DeleteVpcLinkRequest' })

export const ExportApiRequestSchema = t.Object({}, { title: 'ExportApiRequest' })

export const ResetAuthorizersCacheRequestSchema = t.Object(
  {},
  { title: 'ResetAuthorizersCacheRequest' },
)

export const GetApiMappingRequestSchema = t.Object({}, { title: 'GetApiMappingRequest' })

export const GetApiMappingsRequestSchema = t.Object({}, { title: 'GetApiMappingsRequest' })

export const GetApiRequestSchema = t.Object({}, { title: 'GetApiRequest' })

export const GetApisRequestSchema = t.Object({}, { title: 'GetApisRequest' })

export const GetAuthorizerRequestSchema = t.Object({}, { title: 'GetAuthorizerRequest' })

export const GetAuthorizersRequestSchema = t.Object({}, { title: 'GetAuthorizersRequest' })

export const GetDeploymentRequestSchema = t.Object({}, { title: 'GetDeploymentRequest' })

export const GetDeploymentsRequestSchema = t.Object({}, { title: 'GetDeploymentsRequest' })

export const GetDomainNameRequestSchema = t.Object({}, { title: 'GetDomainNameRequest' })

export const GetDomainNamesRequestSchema = t.Object({}, { title: 'GetDomainNamesRequest' })

export const GetIntegrationRequestSchema = t.Object({}, { title: 'GetIntegrationRequest' })

export const GetIntegrationResponseRequestSchema = t.Object(
  {},
  { title: 'GetIntegrationResponseRequest' },
)

export const GetIntegrationResponsesRequestSchema = t.Object(
  {},
  { title: 'GetIntegrationResponsesRequest' },
)

export const GetIntegrationsRequestSchema = t.Object({}, { title: 'GetIntegrationsRequest' })

export const GetModelRequestSchema = t.Object({}, { title: 'GetModelRequest' })

export const GetModelTemplateRequestSchema = t.Object({}, { title: 'GetModelTemplateRequest' })

export const GetModelsRequestSchema = t.Object({}, { title: 'GetModelsRequest' })

export const GetRouteRequestSchema = t.Object({}, { title: 'GetRouteRequest' })

export const GetRouteResponseRequestSchema = t.Object({}, { title: 'GetRouteResponseRequest' })

export const GetRouteResponsesRequestSchema = t.Object({}, { title: 'GetRouteResponsesRequest' })

export const GetRoutesRequestSchema = t.Object({}, { title: 'GetRoutesRequest' })

export const GetStageRequestSchema = t.Object({}, { title: 'GetStageRequest' })

export const GetStagesRequestSchema = t.Object({}, { title: 'GetStagesRequest' })

export const GetTagsRequestSchema = t.Object({}, { title: 'GetTagsRequest' })

export const GetVpcLinkRequestSchema = t.Object({}, { title: 'GetVpcLinkRequest' })

export const GetVpcLinksRequestSchema = t.Object({}, { title: 'GetVpcLinksRequest' })

export const ImportApiRequestSchema = t.Object(
  { Body: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'ImportApiRequest', description: '' },
)

export const ReimportApiRequestSchema = t.Object(
  { Body: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'ReimportApiRequest', description: '' },
)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])) },
  { title: 'TagResourceRequest', description: 'Creates a new Tag resource to represent a tag.' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateApiMappingRequestSchema = t.Object(
  {
    ApiId: t.Intersect([IdSchema, t.Unknown()]),
    ApiMappingKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
    Stage: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  },
  { title: 'UpdateApiMappingRequest', description: 'Updates an ApiMapping.' },
)

export const UpdateApiRequestSchema = t.Object(
  {
    ApiKeySelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    CorsConfiguration: t.Optional(t.Intersect([CorsSchema, t.Unknown()])),
    CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    DisableSchemaValidation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DisableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
    RouteKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
    RouteSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
  },
  { title: 'UpdateApiRequest', description: 'Updates an Api.' },
)

export const UpdateAuthorizerRequestSchema = t.Object(
  {
    AuthorizerCredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AuthorizerPayloadFormatVersion: t.Optional(
      t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
    ),
    AuthorizerResultTtlInSeconds: t.Optional(
      t.Intersect([IntegerWithLengthBetween0And3600Schema, t.Unknown()]),
    ),
    AuthorizerType: t.Optional(t.Intersect([AuthorizerTypeSchema, t.Unknown()])),
    AuthorizerUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    EnableSimpleResponses: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdentitySource: t.Optional(t.Intersect([IdentitySourceListSchema, t.Unknown()])),
    IdentityValidationExpression: t.Optional(
      t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()]),
    ),
    JwtConfiguration: t.Optional(t.Intersect([JWTConfigurationSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  },
  { title: 'UpdateAuthorizerRequest', description: 'Updates an Authorizer.' },
)

export const UpdateDeploymentRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])) },
  { title: 'UpdateDeploymentRequest', description: 'Updates a Deployment.' },
)

export const UpdateDomainNameRequestSchema = t.Object(
  {
    DomainNameConfigurations: t.Optional(
      t.Intersect([DomainNameConfigurationsSchema, t.Unknown()]),
    ),
    MutualTlsAuthentication: t.Optional(
      t.Intersect([MutualTlsAuthenticationInputSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateDomainNameRequest', description: 'Updates a DomainName.' },
)

export const UpdateIntegrationRequestSchema = t.Object(
  {
    ConnectionId: t.Optional(t.Intersect([StringWithLengthBetween1And1024Schema, t.Unknown()])),
    ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    CredentialsArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    IntegrationMethod: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
    IntegrationSubtype: t.Optional(
      t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()]),
    ),
    IntegrationType: t.Optional(t.Intersect([IntegrationTypeSchema, t.Unknown()])),
    IntegrationUri: t.Optional(t.Intersect([UriWithLengthBetween1And2048Schema, t.Unknown()])),
    PassthroughBehavior: t.Optional(t.Intersect([PassthroughBehaviorSchema, t.Unknown()])),
    PayloadFormatVersion: t.Optional(
      t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()]),
    ),
    RequestParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
    RequestTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
    ResponseParameters: t.Optional(t.Intersect([ResponseParametersSchema, t.Unknown()])),
    TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    TimeoutInMillis: t.Optional(
      t.Intersect([IntegerWithLengthBetween50And30000Schema, t.Unknown()]),
    ),
    TlsConfig: t.Optional(t.Intersect([TlsConfigInputSchema, t.Unknown()])),
  },
  { title: 'UpdateIntegrationRequest', description: 'Updates an Integration.' },
)

export const UpdateIntegrationResponseRequestSchema = t.Object(
  {
    ContentHandlingStrategy: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    IntegrationResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
    ResponseParameters: t.Optional(t.Intersect([IntegrationParametersSchema, t.Unknown()])),
    ResponseTemplates: t.Optional(t.Intersect([TemplateMapSchema, t.Unknown()])),
    TemplateSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
  },
  { title: 'UpdateIntegrationResponseRequest', description: 'Updates an IntegrationResponses.' },
)

export const UpdateModelRequestSchema = t.Object(
  {
    ContentType: t.Optional(t.Intersect([StringWithLengthBetween1And256Schema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([StringWithLengthBetween0And32KSchema, t.Unknown()])),
  },
  { title: 'UpdateModelRequest', description: 'Updates a Model.' },
)

export const UpdateRouteRequestSchema = t.Object(
  {
    ApiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AuthorizationScopes: t.Optional(t.Intersect([AuthorizationScopesSchema, t.Unknown()])),
    AuthorizationType: t.Optional(t.Intersect([AuthorizationTypeSchema, t.Unknown()])),
    AuthorizerId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    OperationName: t.Optional(t.Intersect([StringWithLengthBetween1And64Schema, t.Unknown()])),
    RequestModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
    RequestParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
    RouteKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
    RouteResponseSelectionExpression: t.Optional(
      t.Intersect([SelectionExpressionSchema, t.Unknown()]),
    ),
    Target: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])),
  },
  { title: 'UpdateRouteRequest', description: 'Updates a Route.' },
)

export const UpdateRouteResponseRequestSchema = t.Object(
  {
    ModelSelectionExpression: t.Optional(t.Intersect([SelectionExpressionSchema, t.Unknown()])),
    ResponseModels: t.Optional(t.Intersect([RouteModelsSchema, t.Unknown()])),
    ResponseParameters: t.Optional(t.Intersect([RouteParametersSchema, t.Unknown()])),
    RouteResponseKey: t.Optional(t.Intersect([SelectionKeySchema, t.Unknown()])),
  },
  { title: 'UpdateRouteResponseRequest', description: 'Updates a RouteResponse.' },
)

export const UpdateStageRequestSchema = t.Object(
  {
    AccessLogSettings: t.Optional(t.Intersect([AccessLogSettingsSchema, t.Unknown()])),
    AutoDeploy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ClientCertificateId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    DefaultRouteSettings: t.Optional(t.Intersect([RouteSettingsSchema, t.Unknown()])),
    DeploymentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringWithLengthBetween0And1024Schema, t.Unknown()])),
    RouteSettings: t.Optional(t.Intersect([RouteSettingsMapSchema, t.Unknown()])),
    StageVariables: t.Optional(t.Intersect([StageVariablesMapSchema, t.Unknown()])),
  },
  { title: 'UpdateStageRequest', description: 'Updates a Stage.' },
)

export const UpdateVpcLinkRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringWithLengthBetween1And128Schema, t.Unknown()])) },
  { title: 'UpdateVpcLinkRequest', description: 'Updates a VPC link.' },
)
