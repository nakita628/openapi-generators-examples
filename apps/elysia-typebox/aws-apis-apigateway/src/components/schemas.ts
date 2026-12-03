import { t } from 'elysia'

export const StringSchema = t.String()

export const BooleanSchema = t.Boolean()

export const TimestampSchema = t.Date()

export const ListOfStringSchema = t.Array(StringSchema)

export const MapOfStringToStringSchema = t.Record(t.String(), StringSchema)

export const ApiKeySchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    customerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    stageKeys: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    description:
      'A resource that can be distributed to callers for executing Method resources that require an API key. API keys can be mapped to any Stage on any RestApi, which indicates that the callers with the API key can make requests to that stage.',
  },
)

export const StageKeySchema = t.Object(
  {
    restApiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A reference to a unique stage identified in the format <code>{restApiId}/{stage}</code>.',
  },
)

export const BadRequestExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const AuthorizerTypeSchema = t.UnionEnum(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS'], {
  description:
    'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
  default: undefined,
})

export const ProviderARNSchema = t.String()

export const ListOfARNsSchema = t.Array(ProviderARNSchema)

export const NullableIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const AuthorizerSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([AuthorizerTypeSchema, t.Unknown()])),
    providerARNs: t.Optional(t.Intersect([ListOfARNsSchema, t.Unknown()])),
    authType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizerUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizerCredentials: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identitySource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identityValidationExpression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizerResultTtlInSeconds: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Represents an authorization layer for methods. If enabled on a method, API Gateway will activate the authorizer when a client calls the method.',
  },
)

export const BasePathMappingSchema = t.Object(
  {
    basePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    restApiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the base path that callers of the API must provide as part of the URL after the domain name.',
  },
)

export const MethodSnapshotSchema = t.Object(
  {
    authorizationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    apiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Represents a summary of a Method resource, given a particular date and time.' },
)

export const MapOfMethodSnapshotSchema = t.Record(t.String(), MethodSnapshotSchema)

export const PathToMapOfMethodSnapshotSchema = t.Record(t.String(), MapOfMethodSnapshotSchema)

export const DeploymentSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    apiSummary: t.Optional(t.Intersect([PathToMapOfMethodSnapshotSchema, t.Unknown()])),
  },
  {
    description:
      'An immutable representation of a RestApi resource that can be called by users using Stages. A deployment must be associated with a Stage for it to be callable over the Internet.',
  },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const DocumentationPartTypeSchema = t.UnionEnum(
  [
    'API',
    'AUTHORIZER',
    'MODEL',
    'RESOURCE',
    'METHOD',
    'PATH_PARAMETER',
    'QUERY_PARAMETER',
    'REQUEST_HEADER',
    'REQUEST_BODY',
    'RESPONSE',
    'RESPONSE_HEADER',
    'RESPONSE_BODY',
  ],
  { default: undefined },
)

export const DocumentationPartLocationStatusCodeSchema = t.String({
  pattern: '^([1-5]\\d\\d|\\*|\\s*)$',
})

export const DocumentationPartLocationSchema = t.Object(
  {
    type: t.Intersect([DocumentationPartTypeSchema, t.Unknown()]),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    method: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([DocumentationPartLocationStatusCodeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Specifies the target API entity to which the documentation applies.' },
)

export const DocumentationPartSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([DocumentationPartLocationSchema, t.Unknown()])),
    properties: t.Optional(t.Unknown()),
  },
  { description: 'A documentation part for a targeted API entity.' },
)

export const DocumentationVersionSchema = t.Object(
  {
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A snapshot of the documentation of an API.' },
)

export const EndpointTypeSchema = t.UnionEnum(['REGIONAL', 'EDGE', 'PRIVATE'], {
  description:
    'The endpoint type. The valid values are <code>EDGE</code> for edge-optimized API setup, most suitable for mobile applications; <code>REGIONAL</code> for regional API endpoint setup, most suitable for calling from AWS Region; and <code>PRIVATE</code> for private APIs.',
  default: undefined,
})

export const ListOfEndpointTypeSchema = t.Array(EndpointTypeSchema)

export const EndpointConfigurationSchema = t.Object(
  {
    types: t.Optional(t.Intersect([ListOfEndpointTypeSchema, t.Unknown()])),
    vpcEndpointIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
  },
)

export const DomainNameStatusSchema = t.UnionEnum(
  [
    'AVAILABLE',
    'UPDATING',
    'PENDING',
    'PENDING_CERTIFICATE_REIMPORT',
    'PENDING_OWNERSHIP_VERIFICATION',
  ],
  { default: undefined },
)

export const SecurityPolicySchema = t.UnionEnum(['TLS_1_0', 'TLS_1_2'], { default: undefined })

export const MutualTlsAuthenticationSchema = t.Object(
  {
    truststoreUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    truststoreVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    truststoreWarnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  },
)

export const DomainNameSchema = t.Object(
  {
    domainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateUploadDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    regionalDomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    regionalHostedZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    regionalCertificateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    regionalCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    distributionDomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    distributionHostedZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    endpointConfiguration: t.Optional(t.Intersect([EndpointConfigurationSchema, t.Unknown()])),
    domainNameStatus: t.Optional(t.Intersect([DomainNameStatusSchema, t.Unknown()])),
    domainNameStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    securityPolicy: t.Optional(t.Intersect([SecurityPolicySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    mutualTlsAuthentication: t.Optional(t.Intersect([MutualTlsAuthenticationSchema, t.Unknown()])),
    ownershipVerificationCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a custom domain name as a user-friendly host name of an API (RestApi).',
  },
)

export const ModelSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    contentType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Represents the data structure of a method's request or response payload." },
)

export const RequestValidatorSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    validateRequestBody: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    validateRequestParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'A set of validation rules for incoming Method requests.' },
)

export const NullableBooleanSchema = t.Boolean()

export const MapOfStringToBooleanSchema = t.Record(t.String(), NullableBooleanSchema)

export const StatusCodeSchema = t.String({
  pattern: '[1-5]\\d\\d',
  description: 'The status code.',
})

export const MethodResponseSchema = t.Object(
  {
    statusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    responseParameters: t.Optional(t.Intersect([MapOfStringToBooleanSchema, t.Unknown()])),
    responseModels: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a method response of a given HTTP status code returned to the client. The method response is passed from the back end through the associated integration response that can be transformed using a mapping template. ',
  },
)

export const MapOfMethodResponseSchema = t.Record(t.String(), MethodResponseSchema)

export const IntegrationTypeSchema = t.UnionEnum(
  ['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'],
  {
    description:
      'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
    default: undefined,
  },
)

export const ConnectionTypeSchema = t.UnionEnum(['INTERNET', 'VPC_LINK'], { default: undefined })

export const ContentHandlingStrategySchema = t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
  default: undefined,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegrationResponseSchema = t.Object(
  {
    statusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    selectionPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    responseParameters: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    responseTemplates: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    contentHandling: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  },
  {
    description:
      'Represents an integration response. The status code must map to an existing MethodResponse, and parameters and templates can be used to transform the back-end response.',
  },
)

export const MapOfIntegrationResponseSchema = t.Record(t.String(), IntegrationResponseSchema)

export const TlsConfigSchema = t.Object(
  { insecureSkipVerification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Specifies the TLS configuration for an integration.' },
)

export const IntegrationSchema = t.Object(
  {
    type: t.Optional(t.Intersect([IntegrationTypeSchema, t.Unknown()])),
    httpMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    uri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    connectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    connectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    credentials: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requestParameters: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    requestTemplates: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    passthroughBehavior: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    contentHandling: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    timeoutInMillis: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    cacheNamespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheKeyParameters: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    integrationResponses: t.Optional(t.Intersect([MapOfIntegrationResponseSchema, t.Unknown()])),
    tlsConfig: t.Optional(t.Intersect([TlsConfigSchema, t.Unknown()])),
  },
  { description: 'Represents an HTTP, HTTP_PROXY, AWS, AWS_PROXY, or Mock integration.' },
)

export const MethodSchema = t.Object(
  {
    httpMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizationType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    apiKeyRequired: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    requestValidatorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    operationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requestParameters: t.Optional(t.Intersect([MapOfStringToBooleanSchema, t.Unknown()])),
    requestModels: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    methodResponses: t.Optional(t.Intersect([MapOfMethodResponseSchema, t.Unknown()])),
    methodIntegration: t.Optional(t.Intersect([IntegrationSchema, t.Unknown()])),
    authorizationScopes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      ' Represents a client-facing interface by which the client calls the API to access back-end resources. A Method resource is integrated with an Integration resource. Both consist of a request and one or more responses. The method request takes the client input that is passed to the back end through the integration request. A method response returns the output from the back end to the client through an integration response. A method request is embodied in a Method resource, whereas an integration request is embodied in an Integration resource. On the other hand, a method response is represented by a MethodResponse resource, whereas an integration response is represented by an IntegrationResponse resource. ',
  },
)

export const MapOfMethodSchema = t.Record(t.String(), MethodSchema)

export const ResourceSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    parentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    pathPart: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceMethods: t.Optional(t.Intersect([MapOfMethodSchema, t.Unknown()])),
  },
  { description: 'Represents an API resource.' },
)

export const ApiKeySourceTypeSchema = t.UnionEnum(['HEADER', 'AUTHORIZER'], { default: undefined })

export const RestApiSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    binaryMediaTypes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    minimumCompressionSize: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    apiKeySource: t.Optional(t.Intersect([ApiKeySourceTypeSchema, t.Unknown()])),
    endpointConfiguration: t.Optional(t.Intersect([EndpointConfigurationSchema, t.Unknown()])),
    policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    disableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Represents a REST API.' },
)

export const CacheClusterSizeSchema = t.UnionEnum(
  ['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'],
  { description: 'Returns the size of the CacheCluster.', default: undefined },
)

export const CacheClusterStatusSchema = t.UnionEnum(
  ['CREATE_IN_PROGRESS', 'AVAILABLE', 'DELETE_IN_PROGRESS', 'NOT_AVAILABLE', 'FLUSH_IN_PROGRESS'],
  { description: 'Returns the status of the CacheCluster.', default: undefined },
)

export const UnauthorizedCacheControlHeaderStrategySchema = t.UnionEnum(
  ['FAIL_WITH_403', 'SUCCEED_WITH_RESPONSE_HEADER', 'SUCCEED_WITHOUT_RESPONSE_HEADER'],
  { default: undefined },
)

export const MethodSettingSchema = t.Object(
  {
    metricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    loggingLevel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataTraceEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    throttlingBurstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    throttlingRateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    cachingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    cacheTtlInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    cacheDataEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    requireAuthorizationForCacheControl: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    unauthorizedCacheControlHeaderStrategy: t.Optional(
      t.Intersect([UnauthorizedCacheControlHeaderStrategySchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies the method setting properties.' },
)

export const MapOfMethodSettingsSchema = t.Record(t.String(), MethodSettingSchema)

export const AccessLogSettingsSchema = t.Object(
  {
    format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    destinationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Access log settings, including the access log format and access log destination ARN.',
  },
)

export const CanarySettingsSchema = t.Object(
  {
    percentTraffic: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    deploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stageVariableOverrides: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    useStageCache: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Configuration settings of a canary deployment.' },
)

export const StageSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clientCertificateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheClusterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    cacheClusterSize: t.Optional(t.Intersect([CacheClusterSizeSchema, t.Unknown()])),
    cacheClusterStatus: t.Optional(t.Intersect([CacheClusterStatusSchema, t.Unknown()])),
    methodSettings: t.Optional(t.Intersect([MapOfMethodSettingsSchema, t.Unknown()])),
    variables: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    documentationVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accessLogSettings: t.Optional(t.Intersect([AccessLogSettingsSchema, t.Unknown()])),
    canarySettings: t.Optional(t.Intersect([CanarySettingsSchema, t.Unknown()])),
    tracingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    webAclArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a unique identifier for a version of a deployed RestApi that is callable by users.',
  },
)

export const ThrottleSettingsSchema = t.Object(
  {
    burstLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    rateLimit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: ' The API request rate limits.' },
)

export const MapOfApiStageThrottleSettingsSchema = t.Record(t.String(), ThrottleSettingsSchema)

export const ApiStageSchema = t.Object(
  {
    apiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    throttle: t.Optional(t.Intersect([MapOfApiStageThrottleSettingsSchema, t.Unknown()])),
  },
  { description: 'API stage name of the associated API stage in a usage plan.' },
)

export const ListOfApiStageSchema = t.Array(ApiStageSchema)

export const QuotaPeriodTypeSchema = t.UnionEnum(['DAY', 'WEEK', 'MONTH'], { default: undefined })

export const QuotaSettingsSchema = t.Object(
  {
    limit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    offset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    period: t.Optional(t.Intersect([QuotaPeriodTypeSchema, t.Unknown()])),
  },
  { description: 'Quotas configured for a usage plan.' },
)

export const UsagePlanSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    apiStages: t.Optional(t.Intersect([ListOfApiStageSchema, t.Unknown()])),
    throttle: t.Optional(t.Intersect([ThrottleSettingsSchema, t.Unknown()])),
    quota: t.Optional(t.Intersect([QuotaSettingsSchema, t.Unknown()])),
    productCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a usage plan used to specify who can assess associated API stages. Optionally, target request rate and quota limits can be set. In some cases clients can exceed the targets that you set. Don’t rely on usage plans to control costs. Consider using <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html">Amazon Web Services Budgets</a> to monitor costs and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF</a> to manage API requests.',
  },
)

export const UsagePlanKeySchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents a usage plan key to identify a plan customer.' },
)

export const VpcLinkStatusSchema = t.UnionEnum(['AVAILABLE', 'PENDING', 'DELETING', 'FAILED'], {
  default: undefined,
})

export const VpcLinkSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetArns: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([VpcLinkStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    description:
      'An API Gateway VPC link for a RestApi to access resources in an Amazon Virtual Private Cloud (VPC).',
  },
)

export const ClientCertificateSchema = t.Object(
  {
    clientCertificateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    pemEncodedCertificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    expirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a client certificate used to configure client-side SSL authentication while sending requests to the integration endpoint.',
  },
)

export const AccountSchema = t.Object(
  {
    cloudwatchRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    throttleSettings: t.Optional(t.Intersect([ThrottleSettingsSchema, t.Unknown()])),
    features: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    apiKeyVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents an AWS account that is associated with API Gateway.' },
)

export const ListOfApiKeySchema = t.Array(ApiKeySchema)

export const ApiKeysSchema = t.Object(
  {
    warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfApiKeySchema, t.Unknown()])),
  },
  { description: 'Represents a collection of API keys as represented by an ApiKeys resource.' },
)

export const ListOfAuthorizerSchema = t.Array(AuthorizerSchema)

export const AuthorizersSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfAuthorizerSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of Authorizer resources.' },
)

export const ListOfBasePathMappingSchema = t.Array(BasePathMappingSchema)

export const BasePathMappingsSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfBasePathMappingSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of BasePathMapping resources.' },
)

export const ListOfClientCertificateSchema = t.Array(ClientCertificateSchema)

export const ClientCertificatesSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfClientCertificateSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of ClientCertificate resources.' },
)

export const ListOfDeploymentSchema = t.Array(DeploymentSchema)

export const DeploymentsSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfDeploymentSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a collection resource that contains zero or more references to your existing deployments, and links that guide you on how to interact with your collection. The collection offers a paginated view of the contained deployments.',
  },
)

export const ListOfDocumentationPartSchema = t.Array(DocumentationPartSchema)

export const DocumentationPartsSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfDocumentationPartSchema, t.Unknown()])),
  },
  { description: 'The collection of documentation parts of an API.' },
)

export const ListOfDocumentationVersionSchema = t.Array(DocumentationVersionSchema)

export const DocumentationVersionsSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfDocumentationVersionSchema, t.Unknown()])),
  },
  { description: 'The collection of documentation snapshots of an API. ' },
)

export const ListOfDomainNameSchema = t.Array(DomainNameSchema)

export const DomainNamesSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfDomainNameSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of DomainName resources.' },
)

export const BlobSchema = t.String()

export const ExportResponseSchema = t.Object(
  { body: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  { description: 'The binary blob response to GetExport, which contains the generated SDK.' },
)

export const GatewayResponseTypeSchema = t.UnionEnum(
  [
    'DEFAULT_4XX',
    'DEFAULT_5XX',
    'RESOURCE_NOT_FOUND',
    'UNAUTHORIZED',
    'INVALID_API_KEY',
    'ACCESS_DENIED',
    'AUTHORIZER_FAILURE',
    'AUTHORIZER_CONFIGURATION_ERROR',
    'INVALID_SIGNATURE',
    'EXPIRED_TOKEN',
    'MISSING_AUTHENTICATION_TOKEN',
    'INTEGRATION_FAILURE',
    'INTEGRATION_TIMEOUT',
    'API_CONFIGURATION_ERROR',
    'UNSUPPORTED_MEDIA_TYPE',
    'BAD_REQUEST_PARAMETERS',
    'BAD_REQUEST_BODY',
    'REQUEST_TOO_LARGE',
    'THROTTLED',
    'QUOTA_EXCEEDED',
    'WAF_FILTERED',
  ],
  { default: undefined },
)

export const GatewayResponseSchema = t.Object(
  {
    responseType: t.Optional(t.Intersect([GatewayResponseTypeSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    responseParameters: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    responseTemplates: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    defaultResponse: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A gateway response of a given response type and status code, with optional response parameters and mapping templates.',
  },
)

export const ListOfGatewayResponseSchema = t.Array(GatewayResponseSchema)

export const GatewayResponsesSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfGatewayResponseSchema, t.Unknown()])),
  },
  {
    description:
      'The collection of the GatewayResponse instances of a RestApi as a <code>responseType</code>-to-GatewayResponse object map of key-value pairs. As such, pagination is not supported for querying this collection.',
  },
)

export const TemplateSchema = t.Object(
  { value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Represents a mapping template used to transform a payload.' },
)

export const ListOfModelSchema = t.Array(ModelSchema)

export const ModelsSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfModelSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of Model resources.' },
)

export const ListOfRequestValidatorSchema = t.Array(RequestValidatorSchema)

export const RequestValidatorsSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfRequestValidatorSchema, t.Unknown()])),
  },
  { description: 'A collection of RequestValidator resources of a given RestApi.' },
)

export const ListOfResourceSchema = t.Array(ResourceSchema)

export const ResourcesSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfResourceSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of Resource resources.' },
)

export const ListOfRestApiSchema = t.Array(RestApiSchema)

export const RestApisSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfRestApiSchema, t.Unknown()])),
  },
  {
    description:
      'Contains references to your APIs and links that guide you in how to interact with your collection. A collection offers a paginated view of your APIs.',
  },
)

export const SdkResponseSchema = t.Object(
  { body: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) },
  { description: 'The binary blob response to GetSdk, which contains the generated SDK.' },
)

export const SdkConfigurationPropertySchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    friendlyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    required: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    defaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A configuration property of an SDK type.' },
)

export const ListOfSdkConfigurationPropertySchema = t.Array(SdkConfigurationPropertySchema)

export const SdkTypeSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    friendlyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configurationProperties: t.Optional(
      t.Intersect([ListOfSdkConfigurationPropertySchema, t.Unknown()]),
    ),
  },
  { description: 'A type of SDK that API Gateway can generate.' },
)

export const ListOfSdkTypeSchema = t.Array(SdkTypeSchema)

export const SdkTypesSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfSdkTypeSchema, t.Unknown()])),
  },
  { description: 'The collection of SdkType instances.' },
)

export const ListOfStageSchema = t.Array(StageSchema)

export const StagesSchema = t.Object(
  { item: t.Optional(t.Intersect([ListOfStageSchema, t.Unknown()])) },
  { description: 'A list of Stage resources that are associated with the ApiKey resource.' },
)

export const TagsSchema = t.Object(
  { tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])) },
  { description: 'The collection of tags. Each tag element is associated with a given resource.' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ListOfLongSchema = t.Array(LongSchema)

export const ListOfUsageSchema = t.Array(ListOfLongSchema)

export const MapOfKeyUsagesSchema = t.Record(t.String(), ListOfUsageSchema)

export const UsageSchema = t.Object(
  {
    usagePlanId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    endDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([MapOfKeyUsagesSchema, t.Unknown()])),
  },
  { description: 'Represents the usage data of a usage plan.' },
)

export const ListOfUsagePlanKeySchema = t.Array(UsagePlanKeySchema)

export const UsagePlanKeysSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfUsagePlanKeySchema, t.Unknown()])),
  },
  {
    description:
      'Represents the collection of usage plan keys added to usage plans for the associated API keys and, possibly, other types of keys.',
  },
)

export const ListOfUsagePlanSchema = t.Array(UsagePlanSchema)

export const UsagePlansSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfUsagePlanSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of usage plans for an AWS account.' },
)

export const ListOfVpcLinkSchema = t.Array(VpcLinkSchema)

export const VpcLinksSchema = t.Object(
  {
    position: t.Optional(StringSchema),
    items: t.Optional(t.Intersect([ListOfVpcLinkSchema, t.Unknown()])),
  },
  { description: "The collection of VPC links under the caller's account in a region." },
)

export const ApiKeyIdsSchema = t.Object(
  {
    ids: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'The identifier of an ApiKey used in a UsagePlan.' },
)

export const DocumentationPartIdsSchema = t.Object(
  {
    ids: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    warnings: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'A collection of the imported DocumentationPart identifiers.' },
)

export const MapOfStringToListSchema = t.Record(t.String(), ListOfStringSchema)

export const TestInvokeAuthorizerResponseSchema = t.Object(
  {
    clientStatus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    log: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    latency: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorization: t.Optional(t.Intersect([MapOfStringToListSchema, t.Unknown()])),
    claims: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  { description: 'Represents the response of the test invoke request for a custom Authorizer' },
)

export const TestInvokeMethodResponseSchema = t.Object(
  {
    status: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    headers: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    multiValueHeaders: t.Optional(t.Intersect([MapOfStringToListSchema, t.Unknown()])),
    log: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    latency: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Represents the response of the test invoke request in the HTTP method.' },
)

export const OpSchema = t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
  default: undefined,
})

export const PatchOperationSchema = t.Object(
  {
    op: t.Optional(t.Intersect([OpSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    from: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
  },
)

export const ApiKeysFormatSchema = t.Literal('csv')

export const ListOfStageKeysSchema = t.Array(StageKeySchema)

export const CreateApiKeyRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    generateDistinctId: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stageKeys: t.Optional(t.Intersect([ListOfStageKeysSchema, t.Unknown()])),
    customerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  { title: 'CreateApiKeyRequest', description: 'Request to create an ApiKey resource.' },
)

export const CreateAuthorizerRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Intersect([AuthorizerTypeSchema, t.Unknown()]),
    providerARNs: t.Optional(t.Intersect([ListOfARNsSchema, t.Unknown()])),
    authType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizerUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizerCredentials: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identitySource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identityValidationExpression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizerResultTtlInSeconds: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    title: 'CreateAuthorizerRequest',
    description: 'Request to add a new Authorizer to an existing RestApi resource.',
  },
)

export const CreateBasePathMappingRequestSchema = t.Object(
  {
    basePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    restApiId: t.Intersect([StringSchema, t.Unknown()]),
    stage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'CreateBasePathMappingRequest',
    description: 'Requests API Gateway to create a new BasePathMapping resource.',
  },
)

export const DeploymentCanarySettingsSchema = t.Object(
  {
    percentTraffic: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    stageVariableOverrides: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    useStageCache: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The input configuration for a canary deployment.' },
)

export const CreateDeploymentRequestSchema = t.Object(
  {
    stageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stageDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheClusterEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    cacheClusterSize: t.Optional(t.Intersect([CacheClusterSizeSchema, t.Unknown()])),
    variables: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    canarySettings: t.Optional(t.Intersect([DeploymentCanarySettingsSchema, t.Unknown()])),
    tracingEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    title: 'CreateDeploymentRequest',
    description: 'Requests API Gateway to create a Deployment resource.',
  },
)

export const CreateDocumentationPartRequestSchema = t.Object(
  {
    location: t.Intersect([DocumentationPartLocationSchema, t.Unknown()]),
    properties: t.Unknown(),
  },
  {
    title: 'CreateDocumentationPartRequest',
    description: 'Creates a new documentation part of a given API.',
  },
)

export const CreateDocumentationVersionRequestSchema = t.Object(
  {
    documentationVersion: t.Intersect([StringSchema, t.Unknown()]),
    stageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'CreateDocumentationVersionRequest',
    description: 'Creates a new documentation version of a given API.',
  },
)

export const MutualTlsAuthenticationInputSchema = t.Object(
  {
    truststoreUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    truststoreVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  },
)

export const CreateDomainNameRequestSchema = t.Object(
  {
    domainName: t.Intersect([StringSchema, t.Unknown()]),
    certificateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificatePrivateKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateChain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    regionalCertificateName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    regionalCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    endpointConfiguration: t.Optional(t.Intersect([EndpointConfigurationSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    securityPolicy: t.Optional(t.Intersect([SecurityPolicySchema, t.Unknown()])),
    mutualTlsAuthentication: t.Optional(MutualTlsAuthenticationInputSchema),
    ownershipVerificationCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateDomainNameRequest', description: 'A request to create a new domain name.' },
)

export const CreateModelRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    contentType: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'CreateModelRequest',
    description: 'Request to add a new Model to an existing RestApi resource.',
  },
)

export const CreateRequestValidatorRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    validateRequestBody: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    validateRequestParameters: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'CreateRequestValidatorRequest',
    description: 'Creates a RequestValidator of a given RestApi.',
  },
)

export const CreateResourceRequestSchema = t.Object(
  { pathPart: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'CreateResourceRequest',
    description: 'Requests API Gateway to create a Resource resource.',
  },
)

export const CreateRestApiRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cloneFrom: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    binaryMediaTypes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    minimumCompressionSize: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    apiKeySource: t.Optional(t.Intersect([ApiKeySourceTypeSchema, t.Unknown()])),
    endpointConfiguration: t.Optional(t.Intersect([EndpointConfigurationSchema, t.Unknown()])),
    policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    disableExecuteApiEndpoint: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'CreateRestApiRequest',
    description: 'The POST Request to add a new RestApi resource to your collection.',
  },
)

export const CreateStageRequestSchema = t.Object(
  {
    stageName: t.Intersect([StringSchema, t.Unknown()]),
    deploymentId: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheClusterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    cacheClusterSize: t.Optional(t.Intersect([CacheClusterSizeSchema, t.Unknown()])),
    variables: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    documentationVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    canarySettings: t.Optional(t.Intersect([CanarySettingsSchema, t.Unknown()])),
    tracingEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  { title: 'CreateStageRequest', description: 'Requests API Gateway to create a Stage resource.' },
)

export const CreateUsagePlanKeyRequestSchema = t.Object(
  {
    keyId: t.Intersect([StringSchema, t.Unknown()]),
    keyType: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'CreateUsagePlanKeyRequest',
    description:
      'The POST request to create a usage plan key for adding an existing API key to a usage plan.',
  },
)

export const CreateUsagePlanRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    apiStages: t.Optional(t.Intersect([ListOfApiStageSchema, t.Unknown()])),
    throttle: t.Optional(t.Intersect([ThrottleSettingsSchema, t.Unknown()])),
    quota: t.Optional(t.Intersect([QuotaSettingsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    title: 'CreateUsagePlanRequest',
    description:
      'The POST request to create a usage plan with the name, description, throttle limits and quota limits, as well as the associated API stages, specified in the payload.',
  },
)

export const CreateVpcLinkRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetArns: t.Intersect([ListOfStringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    title: 'CreateVpcLinkRequest',
    description:
      "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
  },
)

export const DeleteApiKeyRequestSchema = t.Object(
  {},
  { title: 'DeleteApiKeyRequest', description: 'A request to delete the ApiKey resource.' },
)

export const DeleteAuthorizerRequestSchema = t.Object(
  {},
  {
    title: 'DeleteAuthorizerRequest',
    description: 'Request to delete an existing Authorizer resource.',
  },
)

export const DeleteBasePathMappingRequestSchema = t.Object(
  {},
  {
    title: 'DeleteBasePathMappingRequest',
    description: 'A request to delete the BasePathMapping resource.',
  },
)

export const DeleteClientCertificateRequestSchema = t.Object(
  {},
  {
    title: 'DeleteClientCertificateRequest',
    description: 'A request to delete the ClientCertificate resource.',
  },
)

export const DeleteDeploymentRequestSchema = t.Object(
  {},
  {
    title: 'DeleteDeploymentRequest',
    description: 'Requests API Gateway to delete a Deployment resource.',
  },
)

export const DeleteDocumentationPartRequestSchema = t.Object(
  {},
  {
    title: 'DeleteDocumentationPartRequest',
    description: 'Deletes an existing documentation part of an API.',
  },
)

export const DeleteDocumentationVersionRequestSchema = t.Object(
  {},
  {
    title: 'DeleteDocumentationVersionRequest',
    description: 'Deletes an existing documentation version of an API.',
  },
)

export const DeleteDomainNameRequestSchema = t.Object(
  {},
  { title: 'DeleteDomainNameRequest', description: 'A request to delete the DomainName resource.' },
)

export const DeleteGatewayResponseRequestSchema = t.Object(
  {},
  {
    title: 'DeleteGatewayResponseRequest',
    description:
      'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
  },
)

export const DeleteIntegrationRequestSchema = t.Object(
  {},
  { title: 'DeleteIntegrationRequest', description: 'Represents a delete integration request.' },
)

export const DeleteIntegrationResponseRequestSchema = t.Object(
  {},
  {
    title: 'DeleteIntegrationResponseRequest',
    description: 'Represents a delete integration response request.',
  },
)

export const DeleteMethodRequestSchema = t.Object(
  {},
  { title: 'DeleteMethodRequest', description: 'Request to delete an existing Method resource.' },
)

export const DeleteMethodResponseRequestSchema = t.Object(
  {},
  {
    title: 'DeleteMethodResponseRequest',
    description: 'A request to delete an existing MethodResponse resource.',
  },
)

export const DeleteModelRequestSchema = t.Object(
  {},
  {
    title: 'DeleteModelRequest',
    description: 'Request to delete an existing model in an existing RestApi resource.',
  },
)

export const DeleteRequestValidatorRequestSchema = t.Object(
  {},
  {
    title: 'DeleteRequestValidatorRequest',
    description: 'Deletes a specified RequestValidator of a given RestApi.',
  },
)

export const DeleteResourceRequestSchema = t.Object(
  {},
  { title: 'DeleteResourceRequest', description: 'Request to delete a Resource.' },
)

export const DeleteRestApiRequestSchema = t.Object(
  {},
  {
    title: 'DeleteRestApiRequest',
    description: 'Request to delete the specified API from your collection.',
  },
)

export const DeleteStageRequestSchema = t.Object(
  {},
  { title: 'DeleteStageRequest', description: 'Requests API Gateway to delete a Stage resource.' },
)

export const DeleteUsagePlanKeyRequestSchema = t.Object(
  {},
  {
    title: 'DeleteUsagePlanKeyRequest',
    description:
      'The DELETE request to delete a usage plan key and remove the underlying API key from the associated usage plan.',
  },
)

export const DeleteUsagePlanRequestSchema = t.Object(
  {},
  {
    title: 'DeleteUsagePlanRequest',
    description: 'The DELETE request to delete a usage plan of a given plan Id.',
  },
)

export const DeleteVpcLinkRequestSchema = t.Object(
  {},
  {
    title: 'DeleteVpcLinkRequest',
    description: 'Deletes an existing VpcLink of a specified identifier.',
  },
)

export const FlushStageAuthorizersCacheRequestSchema = t.Object(
  {},
  {
    title: 'FlushStageAuthorizersCacheRequest',
    description: 'Request to flush authorizer cache entries on a specified stage.',
  },
)

export const FlushStageCacheRequestSchema = t.Object(
  {},
  {
    title: 'FlushStageCacheRequest',
    description: "Requests API Gateway to flush a stage's cache.",
  },
)

export const GenerateClientCertificateRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    title: 'GenerateClientCertificateRequest',
    description: 'A request to generate a ClientCertificate resource.',
  },
)

export const GetAccountRequestSchema = t.Object(
  {},
  {
    title: 'GetAccountRequest',
    description: 'Requests API Gateway to get information about the current Account resource.',
  },
)

export const GetApiKeyRequestSchema = t.Object(
  {},
  {
    title: 'GetApiKeyRequest',
    description: 'A request to get information about the current ApiKey resource.',
  },
)

export const GetApiKeysRequestSchema = t.Object(
  {},
  {
    title: 'GetApiKeysRequest',
    description: 'A request to get information about the current ApiKeys resource.',
  },
)

export const GetAuthorizerRequestSchema = t.Object(
  {},
  {
    title: 'GetAuthorizerRequest',
    description: 'Request to describe an existing Authorizer resource.',
  },
)

export const GetAuthorizersRequestSchema = t.Object(
  {},
  {
    title: 'GetAuthorizersRequest',
    description: 'Request to describe an existing Authorizers resource.',
  },
)

export const GetBasePathMappingRequestSchema = t.Object(
  {},
  {
    title: 'GetBasePathMappingRequest',
    description: 'Request to describe a BasePathMapping resource.',
  },
)

export const GetBasePathMappingsRequestSchema = t.Object(
  {},
  {
    title: 'GetBasePathMappingsRequest',
    description: 'A request to get information about a collection of BasePathMapping resources.',
  },
)

export const GetClientCertificateRequestSchema = t.Object(
  {},
  {
    title: 'GetClientCertificateRequest',
    description: 'A request to get information about the current ClientCertificate resource.',
  },
)

export const GetClientCertificatesRequestSchema = t.Object(
  {},
  {
    title: 'GetClientCertificatesRequest',
    description: 'A request to get information about a collection of ClientCertificate resources.',
  },
)

export const GetDeploymentRequestSchema = t.Object(
  {},
  {
    title: 'GetDeploymentRequest',
    description: 'Requests API Gateway to get information about a Deployment resource.',
  },
)

export const GetDeploymentsRequestSchema = t.Object(
  {},
  {
    title: 'GetDeploymentsRequest',
    description: 'Requests API Gateway to get information about a Deployments collection.',
  },
)

export const GetDocumentationPartRequestSchema = t.Object(
  {},
  {
    title: 'GetDocumentationPartRequest',
    description: 'Gets a specified documentation part of a given API.',
  },
)

export const LocationStatusTypeSchema = t.UnionEnum(['DOCUMENTED', 'UNDOCUMENTED'], {
  default: undefined,
})

export const GetDocumentationPartsRequestSchema = t.Object(
  {},
  {
    title: 'GetDocumentationPartsRequest',
    description:
      'Gets the documentation parts of an API. The result may be filtered by the type, name, or path of API entities (targets).',
  },
)

export const GetDocumentationVersionRequestSchema = t.Object(
  {},
  {
    title: 'GetDocumentationVersionRequest',
    description: 'Gets a documentation snapshot of an API.',
  },
)

export const GetDocumentationVersionsRequestSchema = t.Object(
  {},
  {
    title: 'GetDocumentationVersionsRequest',
    description: 'Gets the documentation versions of an API.',
  },
)

export const GetDomainNameRequestSchema = t.Object(
  {},
  {
    title: 'GetDomainNameRequest',
    description: 'Request to get the name of a DomainName resource.',
  },
)

export const GetDomainNamesRequestSchema = t.Object(
  {},
  {
    title: 'GetDomainNamesRequest',
    description: 'Request to describe a collection of DomainName resources.',
  },
)

export const GetExportRequestSchema = t.Object(
  {},
  {
    title: 'GetExportRequest',
    description: 'Request a new export of a RestApi for a particular Stage.',
  },
)

export const GetGatewayResponseRequestSchema = t.Object(
  {},
  {
    title: 'GetGatewayResponseRequest',
    description: 'Gets a GatewayResponse of a specified response type on the given RestApi.',
  },
)

export const GetGatewayResponsesRequestSchema = t.Object(
  {},
  {
    title: 'GetGatewayResponsesRequest',
    description:
      'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
  },
)

export const GetIntegrationRequestSchema = t.Object(
  {},
  {
    title: 'GetIntegrationRequest',
    description: 'Represents a request to get the integration configuration.',
  },
)

export const GetIntegrationResponseRequestSchema = t.Object(
  {},
  {
    title: 'GetIntegrationResponseRequest',
    description: 'Represents a get integration response request.',
  },
)

export const GetMethodRequestSchema = t.Object(
  {},
  { title: 'GetMethodRequest', description: 'Request to describe an existing Method resource.' },
)

export const GetMethodResponseRequestSchema = t.Object(
  {},
  {
    title: 'GetMethodResponseRequest',
    description: 'Request to describe a MethodResponse resource.',
  },
)

export const GetModelRequestSchema = t.Object(
  {},
  {
    title: 'GetModelRequest',
    description: 'Request to list information about a model in an existing RestApi resource.',
  },
)

export const GetModelTemplateRequestSchema = t.Object(
  {},
  {
    title: 'GetModelTemplateRequest',
    description: 'Request to generate a sample mapping template used to transform the payload.',
  },
)

export const GetModelsRequestSchema = t.Object(
  {},
  {
    title: 'GetModelsRequest',
    description: 'Request to list existing Models defined for a RestApi resource.',
  },
)

export const GetRequestValidatorRequestSchema = t.Object(
  {},
  {
    title: 'GetRequestValidatorRequest',
    description: 'Gets a RequestValidator of a given RestApi.',
  },
)

export const GetRequestValidatorsRequestSchema = t.Object(
  {},
  {
    title: 'GetRequestValidatorsRequest',
    description: 'Gets the RequestValidators collection of a given RestApi.',
  },
)

export const GetResourceRequestSchema = t.Object(
  {},
  { title: 'GetResourceRequest', description: 'Request to list information about a resource.' },
)

export const GetResourcesRequestSchema = t.Object(
  {},
  {
    title: 'GetResourcesRequest',
    description: 'Request to list information about a collection of resources.',
  },
)

export const GetRestApiRequestSchema = t.Object(
  {},
  {
    title: 'GetRestApiRequest',
    description: 'The GET request to list an existing RestApi defined for your collection. ',
  },
)

export const GetRestApisRequestSchema = t.Object(
  {},
  {
    title: 'GetRestApisRequest',
    description: 'The GET request to list existing RestApis defined for your collection.',
  },
)

export const GetSdkRequestSchema = t.Object(
  {},
  {
    title: 'GetSdkRequest',
    description: 'Request a new generated client SDK for a RestApi and Stage.',
  },
)

export const GetSdkTypeRequestSchema = t.Object(
  {},
  { title: 'GetSdkTypeRequest', description: 'Get an SdkType instance.' },
)

export const GetSdkTypesRequestSchema = t.Object(
  {},
  { title: 'GetSdkTypesRequest', description: 'Get the SdkTypes collection.' },
)

export const GetStageRequestSchema = t.Object(
  {},
  {
    title: 'GetStageRequest',
    description: 'Requests API Gateway to get information about a Stage resource.',
  },
)

export const GetStagesRequestSchema = t.Object(
  {},
  {
    title: 'GetStagesRequest',
    description: 'Requests API Gateway to get information about one or more Stage resources.',
  },
)

export const GetTagsRequestSchema = t.Object(
  {},
  { title: 'GetTagsRequest', description: 'Gets the Tags collection for a given resource.' },
)

export const GetUsagePlanKeyRequestSchema = t.Object(
  {},
  {
    title: 'GetUsagePlanKeyRequest',
    description: 'The GET request to get a usage plan key of a given key identifier.',
  },
)

export const GetUsagePlanKeysRequestSchema = t.Object(
  {},
  {
    title: 'GetUsagePlanKeysRequest',
    description:
      'The GET request to get all the usage plan keys representing the API keys added to a specified usage plan.',
  },
)

export const GetUsagePlanRequestSchema = t.Object(
  {},
  {
    title: 'GetUsagePlanRequest',
    description: 'The GET request to get a usage plan of a given plan identifier.',
  },
)

export const GetUsagePlansRequestSchema = t.Object(
  {},
  {
    title: 'GetUsagePlansRequest',
    description: "The GET request to get all the usage plans of the caller's account.",
  },
)

export const GetUsageRequestSchema = t.Object(
  {},
  {
    title: 'GetUsageRequest',
    description:
      'The GET request to get the usage data of a usage plan in a specified time interval.',
  },
)

export const GetVpcLinkRequestSchema = t.Object(
  {},
  {
    title: 'GetVpcLinkRequest',
    description: "Gets a specified VPC link under the caller's account in a region.",
  },
)

export const GetVpcLinksRequestSchema = t.Object(
  {},
  {
    title: 'GetVpcLinksRequest',
    description: "Gets the VpcLinks collection under the caller's account in a selected region.",
  },
)

export const ImportApiKeysRequestSchema = t.Object(
  { body: t.Intersect([BlobSchema, t.Unknown()]) },
  {
    title: 'ImportApiKeysRequest',
    description:
      'The POST request to import API keys from an external source, such as a CSV-formatted file.',
  },
)

export const PutModeSchema = t.UnionEnum(['merge', 'overwrite'], { default: undefined })

export const ImportDocumentationPartsRequestSchema = t.Object(
  { body: t.Intersect([BlobSchema, t.Unknown()]) },
  {
    title: 'ImportDocumentationPartsRequest',
    description: 'Import documentation parts from an external (e.g., OpenAPI) definition file. ',
  },
)

export const ImportRestApiRequestSchema = t.Object(
  { body: t.Intersect([BlobSchema, t.Unknown()]) },
  {
    title: 'ImportRestApiRequest',
    description:
      'A POST request to import an API to API Gateway using an input of an API definition file.',
  },
)

export const ListOfPatchOperationSchema = t.Array(PatchOperationSchema, {
  description:
    'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
})

export const PutGatewayResponseRequestSchema = t.Object(
  {
    statusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    responseParameters: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    responseTemplates: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    title: 'PutGatewayResponseRequest',
    description:
      'Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.',
  },
)

export const PutIntegrationRequestSchema = t.Object(
  {
    type: t.Intersect([IntegrationTypeSchema, t.Unknown()]),
    integrationHttpMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    uri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    connectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    connectionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    credentials: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requestParameters: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    requestTemplates: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    passthroughBehavior: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheNamespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cacheKeyParameters: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    contentHandling: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
    timeoutInMillis: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    tlsConfig: t.Optional(TlsConfigSchema),
  },
  { title: 'PutIntegrationRequest', description: "Sets up a method's integration." },
)

export const PutIntegrationResponseRequestSchema = t.Object(
  {
    selectionPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    responseParameters: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    responseTemplates: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    contentHandling: t.Optional(t.Intersect([ContentHandlingStrategySchema, t.Unknown()])),
  },
  {
    title: 'PutIntegrationResponseRequest',
    description: 'Represents a put integration response request.',
  },
)

export const PutMethodRequestSchema = t.Object(
  {
    authorizationType: t.Intersect([StringSchema, t.Unknown()]),
    authorizerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    apiKeyRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    operationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requestParameters: t.Optional(t.Intersect([MapOfStringToBooleanSchema, t.Unknown()])),
    requestModels: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    requestValidatorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizationScopes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    title: 'PutMethodRequest',
    description: 'Request to add a method to an existing Resource resource.',
  },
)

export const PutMethodResponseRequestSchema = t.Object(
  {
    responseParameters: t.Optional(t.Intersect([MapOfStringToBooleanSchema, t.Unknown()])),
    responseModels: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    title: 'PutMethodResponseRequest',
    description: 'Request to add a MethodResponse to an existing Method resource.',
  },
)

export const PutRestApiRequestSchema = t.Object(
  { body: t.Intersect([BlobSchema, t.Unknown()]) },
  {
    title: 'PutRestApiRequest',
    description:
      'A PUT request to update an existing API, with external API definitions specified as the request body.',
  },
)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([MapOfStringToStringSchema, t.Unknown()]) },
  { title: 'TagResourceRequest', description: 'Adds or updates a tag on a given resource.' },
)

export const TestInvokeAuthorizerRequestSchema = t.Object(
  {
    headers: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    multiValueHeaders: t.Optional(t.Intersect([MapOfStringToListSchema, t.Unknown()])),
    pathWithQueryString: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stageVariables: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    additionalContext: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    title: 'TestInvokeAuthorizerRequest',
    description: 'Make a request to simulate the invocation of an Authorizer.',
  },
)

export const TestInvokeMethodRequestSchema = t.Object(
  {
    pathWithQueryString: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    body: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    headers: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    multiValueHeaders: t.Optional(t.Intersect([MapOfStringToListSchema, t.Unknown()])),
    clientCertificateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stageVariables: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
  },
  {
    title: 'TestInvokeMethodRequest',
    description: 'Make a request to simulate the invocation of a Method.',
  },
)

export const UntagResourceRequestSchema = t.Object(
  {},
  { title: 'UntagResourceRequest', description: 'Removes a tag from a given resource.' },
)

export const UpdateAccountRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateAccountRequest',
    description: 'Requests API Gateway to change information about the current Account resource.',
  },
)

export const UpdateApiKeyRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateApiKeyRequest',
    description: 'A request to change information about an ApiKey resource.',
  },
)

export const UpdateAuthorizerRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateAuthorizerRequest',
    description: 'Request to update an existing Authorizer resource.',
  },
)

export const UpdateBasePathMappingRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateBasePathMappingRequest',
    description: 'A request to change information about the BasePathMapping resource.',
  },
)

export const UpdateClientCertificateRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateClientCertificateRequest',
    description: 'A request to change information about an ClientCertificate resource.',
  },
)

export const UpdateDeploymentRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateDeploymentRequest',
    description: 'Requests API Gateway to change information about a Deployment resource.',
  },
)

export const UpdateDocumentationPartRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateDocumentationPartRequest',
    description: 'Updates an existing documentation part of a given API.',
  },
)

export const UpdateDocumentationVersionRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateDocumentationVersionRequest',
    description: 'Updates an existing documentation version of an API.',
  },
)

export const UpdateDomainNameRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateDomainNameRequest',
    description: 'A request to change information about the DomainName resource.',
  },
)

export const UpdateGatewayResponseRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateGatewayResponseRequest',
    description: 'Updates a GatewayResponse of a specified response type on the given RestApi.',
  },
)

export const UpdateIntegrationRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  { title: 'UpdateIntegrationRequest', description: 'Represents an update integration request.' },
)

export const UpdateIntegrationResponseRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateIntegrationResponseRequest',
    description: 'Represents an update integration response request.',
  },
)

export const UpdateMethodRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  { title: 'UpdateMethodRequest', description: 'Request to update an existing Method resource.' },
)

export const UpdateMethodResponseRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateMethodResponseRequest',
    description: 'A request to update an existing MethodResponse resource.',
  },
)

export const UpdateModelRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateModelRequest',
    description: 'Request to update an existing model in an existing RestApi resource.',
  },
)

export const UpdateRequestValidatorRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateRequestValidatorRequest',
    description: 'Updates a RequestValidator of a given RestApi.',
  },
)

export const UpdateResourceRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateResourceRequest',
    description: 'Request to change information about a Resource resource.',
  },
)

export const UpdateRestApiRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateRestApiRequest',
    description: 'Request to update an existing RestApi resource in your collection.',
  },
)

export const UpdateStageRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateStageRequest',
    description: 'Requests API Gateway to change information about a Stage resource.',
  },
)

export const UpdateUsagePlanRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateUsagePlanRequest',
    description: 'The PATCH request to update a usage plan of a given plan Id.',
  },
)

export const UpdateUsageRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateUsageRequest',
    description:
      'The PATCH request to grant a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
  },
)

export const UpdateVpcLinkRequestSchema = t.Object(
  { patchOperations: t.Optional(t.Intersect([ListOfPatchOperationSchema, t.Unknown()])) },
  {
    title: 'UpdateVpcLinkRequest',
    description: 'Updates an existing VpcLink of a specified identifier.',
  },
)
