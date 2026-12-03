import { t } from 'elysia'

export const DomainNameSchema = t.String({
  pattern: '^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$',
  minLength: 1,
  maxLength: 253,
})

export const StringSchema = t.String()

export const AssociationStatusSchema = t.UnionEnum(['PROCESSING', 'FAILED', 'SUCCESS'], {
  default: undefined,
})

export const ApiAssociationSchema = t.Object(
  {
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    apiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    associationStatus: t.Optional(t.Intersect([AssociationStatusSchema, t.Unknown()])),
    deploymentDetail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an <code>ApiAssociation</code> object.' },
)

export const AssociateApiResponseSchema = t.Object({
  apiAssociation: t.Optional(t.Intersect([ApiAssociationSchema, t.Unknown()])),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const MergeTypeSchema = t.UnionEnum(['MANUAL_MERGE', 'AUTO_MERGE'], { default: undefined })

export const SourceApiAssociationConfigSchema = t.Object(
  { mergeType: t.Optional(t.Intersect([MergeTypeSchema, t.Unknown()])) },
  { description: 'Describes properties used to specify configurations related to a source API.' },
)

export const SourceApiAssociationStatusSchema = t.UnionEnum(
  [
    'MERGE_SCHEDULED',
    'MERGE_FAILED',
    'MERGE_SUCCESS',
    'MERGE_IN_PROGRESS',
    'AUTO_MERGE_SCHEDULE_FAILED',
    'DELETION_SCHEDULED',
    'DELETION_IN_PROGRESS',
    'DELETION_FAILED',
  ],
  { default: undefined },
)

export const DateSchema = t.Date()

export const SourceApiAssociationSchema = t.Object(
  {
    associationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    associationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    mergedApiArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    mergedApiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiAssociationConfig: t.Optional(
      t.Intersect([SourceApiAssociationConfigSchema, t.Unknown()]),
    ),
    sourceApiAssociationStatus: t.Optional(
      t.Intersect([SourceApiAssociationStatusSchema, t.Unknown()]),
    ),
    sourceApiAssociationStatusDetail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastSuccessfulMergeDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the configuration of a source API. A source API is a GraphQL API that is linked to a merged API. There can be multiple source APIs attached to each merged API. When linked to a merged API, the source API\'s schema, data sources, and resolvers will be combined with other linked source API data to form a new, singular API. </p> <p>Source APIs can originate from your account or from other accounts via Amazon Web Services Resource Access Manager. For more information about sharing resources from other accounts, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/what-is.html">What is Amazon Web Services Resource Access Manager?</a> in the <i>Amazon Web Services Resource Access Manager</i> guide.</p>',
  },
)

export const AssociateMergedGraphqlApiResponseSchema = t.Object({
  sourceApiAssociation: t.Optional(t.Intersect([SourceApiAssociationSchema, t.Unknown()])),
})

export const UnauthorizedExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const AssociateSourceGraphqlApiResponseSchema = t.Object({
  sourceApiAssociation: t.Optional(t.Intersect([SourceApiAssociationSchema, t.Unknown()])),
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ApiCachingBehaviorSchema = t.UnionEnum(
  ['FULL_REQUEST_CACHING', 'PER_RESOLVER_CACHING'],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const ApiCacheTypeSchema = t.UnionEnum(
  [
    'T2_SMALL',
    'T2_MEDIUM',
    'R4_LARGE',
    'R4_XLARGE',
    'R4_2XLARGE',
    'R4_4XLARGE',
    'R4_8XLARGE',
    'SMALL',
    'MEDIUM',
    'LARGE',
    'XLARGE',
    'LARGE_2X',
    'LARGE_4X',
    'LARGE_8X',
    'LARGE_12X',
  ],
  { default: undefined },
)

export const ApiCacheStatusSchema = t.UnionEnum(
  ['AVAILABLE', 'CREATING', 'DELETING', 'MODIFYING', 'FAILED'],
  { default: undefined },
)

export const ApiCacheSchema = t.Object(
  {
    ttl: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    apiCachingBehavior: t.Optional(t.Intersect([ApiCachingBehaviorSchema, t.Unknown()])),
    transitEncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    atRestEncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ApiCacheTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ApiCacheStatusSchema, t.Unknown()])),
  },
  { description: 'The <code>ApiCache</code> object.' },
)

export const CreateApiCacheResponseSchema = t.Object(
  { apiCache: t.Optional(t.Intersect([ApiCacheSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>CreateApiCache</code> operation.' },
)

export const ApiKeySchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    expires: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    deletes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Describes an API key.</p> <p>Customers invoke AppSync GraphQL API operations with API keys as an identity mechanism. There are two key versions:</p> <p> <b>da1</b>: We introduced this version at launch in November 2017. These keys always expire after 7 days. Amazon DynamoDB TTL manages key expiration. These keys ceased to be valid after February 21, 2018, and they should no longer be used.</p> <ul> <li> <p> <code>ListApiKeys</code> returns the expiration time in milliseconds.</p> </li> <li> <p> <code>CreateApiKey</code> returns the expiration time in milliseconds.</p> </li> <li> <p> <code>UpdateApiKey</code> is not available for this key version.</p> </li> <li> <p> <code>DeleteApiKey</code> deletes the item from the table.</p> </li> <li> <p>Expiration is stored in DynamoDB as milliseconds. This results in a bug where keys are not automatically deleted because DynamoDB expects the TTL to be stored in seconds. As a one-time action, we deleted these keys from the table on February 21, 2018.</p> </li> </ul> <p> <b>da2</b>: We introduced this version in February 2018 when AppSync added support to extend key expiration.</p> <ul> <li> <p> <code>ListApiKeys</code> returns the expiration time and deletion time in seconds.</p> </li> <li> <p> <code>CreateApiKey</code> returns the expiration time and deletion time in seconds and accepts a user-provided expiration time in seconds.</p> </li> <li> <p> <code>UpdateApiKey</code> returns the expiration time and and deletion time in seconds and accepts a user-provided expiration time in seconds. Expired API keys are kept for 60 days after the expiration time. You can update the key expiration time as long as the key isn't deleted.</p> </li> <li> <p> <code>DeleteApiKey</code> deletes the item from the table.</p> </li> <li> <p>Expiration is stored in DynamoDB as seconds. After the expiration time, using the key to authenticate will fail. However, you can reinstate the key before deletion.</p> </li> <li> <p>Deletion is stored in DynamoDB as seconds. The key is deleted after deletion time.</p> </li> </ul>",
  },
)

export const CreateApiKeyResponseSchema = t.Object({
  apiKey: t.Optional(t.Intersect([ApiKeySchema, t.Unknown()])),
})

export const ApiKeyLimitExceededExceptionSchema = t.Unknown()

export const ApiKeyValidityOutOfBoundsExceptionSchema = t.Unknown()

export const ResourceNameSchema = t.String({
  pattern: '[_A-Za-z][_0-9A-Za-z]*',
  minLength: 1,
  maxLength: 65536,
})

export const DataSourceTypeSchema = t.UnionEnum(
  [
    'AWS_LAMBDA',
    'AMAZON_DYNAMODB',
    'AMAZON_ELASTICSEARCH',
    'NONE',
    'HTTP',
    'RELATIONAL_DATABASE',
    'AMAZON_OPENSEARCH_SERVICE',
    'AMAZON_EVENTBRIDGE',
  ],
  { default: undefined },
)

export const DeltaSyncConfigSchema = t.Object(
  {
    baseTableTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    deltaSyncTableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    deltaSyncTableTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Describes a Delta Sync configuration.' },
)

export const DynamodbDataSourceConfigSchema = t.Object(
  {
    tableName: t.Intersect([StringSchema, t.Unknown()]),
    awsRegion: t.Intersect([StringSchema, t.Unknown()]),
    useCallerCredentials: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    deltaSyncConfig: t.Optional(t.Intersect([DeltaSyncConfigSchema, t.Unknown()])),
    versioned: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon DynamoDB data source configuration.' },
)

export const LambdaDataSourceConfigSchema = t.Object(
  { lambdaFunctionArn: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Describes an Lambda data source configuration.' },
)

export const ElasticsearchDataSourceConfigSchema = t.Object(
  {
    endpoint: t.Intersect([StringSchema, t.Unknown()]),
    awsRegion: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Describes an OpenSearch data source configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>OpenSearchServiceDataSourceConfig</a> to specify an OpenSearch data source.</p>',
  },
)

export const OpenSearchServiceDataSourceConfigSchema = t.Object(
  {
    endpoint: t.Intersect([StringSchema, t.Unknown()]),
    awsRegion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Describes an OpenSearch data source configuration.' },
)

export const AuthorizationTypeSchema = t.Literal('AWS_IAM')

export const AwsIamConfigSchema = t.Object(
  {
    signingRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    signingServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The Identity and Access Management (IAM) configuration.' },
)

export const AuthorizationConfigSchema = t.Object(
  {
    authorizationType: t.Intersect([AuthorizationTypeSchema, t.Unknown()]),
    awsIamConfig: t.Optional(t.Intersect([AwsIamConfigSchema, t.Unknown()])),
  },
  {
    description:
      'The authorization configuration in case the HTTP endpoint requires authorization.',
  },
)

export const HttpDataSourceConfigSchema = t.Object(
  {
    endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authorizationConfig: t.Optional(t.Intersect([AuthorizationConfigSchema, t.Unknown()])),
  },
  { description: 'Describes an HTTP data source configuration.' },
)

export const RelationalDatabaseSourceTypeSchema = t.Literal('RDS_HTTP_ENDPOINT')

export const RdsHttpEndpointConfigSchema = t.Object(
  {
    awsRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dbClusterIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    databaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    awsSecretStoreArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'The Amazon Relational Database Service (Amazon RDS) HTTP endpoint configuration.',
  },
)

export const RelationalDatabaseDataSourceConfigSchema = t.Object(
  {
    relationalDatabaseSourceType: t.Optional(
      t.Intersect([RelationalDatabaseSourceTypeSchema, t.Unknown()]),
    ),
    rdsHttpEndpointConfig: t.Optional(t.Intersect([RdsHttpEndpointConfigSchema, t.Unknown()])),
  },
  { description: 'Describes a relational database data source configuration.' },
)

export const EventBridgeDataSourceConfigSchema = t.Object(
  { eventBusArn: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'Describes an Amazon EventBridge bus data source configuration.' },
)

export const DataSourceSchema = t.Object(
  {
    dataSourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([DataSourceTypeSchema, t.Unknown()])),
    serviceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dynamodbConfig: t.Optional(t.Intersect([DynamodbDataSourceConfigSchema, t.Unknown()])),
    lambdaConfig: t.Optional(t.Intersect([LambdaDataSourceConfigSchema, t.Unknown()])),
    elasticsearchConfig: t.Optional(
      t.Intersect([ElasticsearchDataSourceConfigSchema, t.Unknown()]),
    ),
    openSearchServiceConfig: t.Optional(
      t.Intersect([OpenSearchServiceDataSourceConfigSchema, t.Unknown()]),
    ),
    httpConfig: t.Optional(t.Intersect([HttpDataSourceConfigSchema, t.Unknown()])),
    relationalDatabaseConfig: t.Optional(
      t.Intersect([RelationalDatabaseDataSourceConfigSchema, t.Unknown()]),
    ),
    eventBridgeConfig: t.Optional(t.Intersect([EventBridgeDataSourceConfigSchema, t.Unknown()])),
  },
  { description: 'Describes a data source.' },
)

export const CreateDataSourceResponseSchema = t.Object({
  dataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
})

export const DescriptionSchema = t.String({ pattern: '^.*$', minLength: 0, maxLength: 255 })

export const CertificateArnSchema = t.String({
  pattern:
    '^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)/[0-9A-Za-z_/-]*$',
  minLength: 20,
  maxLength: 2048,
})

export const DomainNameConfigSchema = t.Object(
  {
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    appsyncDomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hostedZoneId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a configuration for a custom domain.' },
)

export const CreateDomainNameResponseSchema = t.Object({
  domainNameConfig: t.Optional(t.Intersect([DomainNameConfigSchema, t.Unknown()])),
})

export const MappingTemplateSchema = t.String({ pattern: '^.*$', minLength: 1, maxLength: 65536 })

export const ConflictHandlerTypeSchema = t.UnionEnum(
  ['OPTIMISTIC_CONCURRENCY', 'LAMBDA', 'AUTOMERGE', 'NONE'],
  { default: undefined },
)

export const ConflictDetectionTypeSchema = t.UnionEnum(['VERSION', 'NONE'], { default: undefined })

export const LambdaConflictHandlerConfigSchema = t.Object(
  { lambdaConflictHandlerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The <code>LambdaConflictHandlerConfig</code> object when configuring <code>LAMBDA</code> as the Conflict Handler.',
  },
)

export const SyncConfigSchema = t.Object(
  {
    conflictHandler: t.Optional(t.Intersect([ConflictHandlerTypeSchema, t.Unknown()])),
    conflictDetection: t.Optional(t.Intersect([ConflictDetectionTypeSchema, t.Unknown()])),
    lambdaConflictHandlerConfig: t.Optional(
      t.Intersect([LambdaConflictHandlerConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
  },
)

export const MaxBatchSizeSchema = t.Integer({ minimum: 0, maximum: 2000 })

export const RuntimeNameSchema = t.Literal('APPSYNC_JS')

export const AppSyncRuntimeSchema = t.Object(
  {
    name: t.Intersect([RuntimeNameSchema, t.Unknown()]),
    runtimeVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
  },
)

export const CodeSchema = t.String({ minLength: 1, maxLength: 32768 })

export const FunctionConfigurationSchema = t.Object(
  {
    functionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    functionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataSourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    requestMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    responseMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    functionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    syncConfig: t.Optional(SyncConfigSchema),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
    runtime: t.Optional(AppSyncRuntimeSchema),
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
  },
  {
    description:
      'A function is a reusable entity. You can use multiple functions to compose the resolver logic.',
  },
)

export const CreateFunctionResponseSchema = t.Object({
  functionConfiguration: t.Optional(t.Intersect([FunctionConfigurationSchema, t.Unknown()])),
})

export const AuthenticationTypeSchema = t.UnionEnum(
  ['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT', 'AWS_LAMBDA'],
  { default: undefined },
)

export const FieldLogLevelSchema = t.UnionEnum(['NONE', 'ERROR', 'ALL'], { default: undefined })

export const LogConfigSchema = t.Object(
  {
    fieldLogLevel: t.Intersect([FieldLogLevelSchema, t.Unknown()]),
    cloudWatchLogsRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    excludeVerboseContent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The Amazon CloudWatch Logs configuration.' },
)

export const DefaultActionSchema = t.UnionEnum(['ALLOW', 'DENY'], { default: undefined })

export const UserPoolConfigSchema = t.Object(
  {
    userPoolId: t.Intersect([StringSchema, t.Unknown()]),
    awsRegion: t.Intersect([StringSchema, t.Unknown()]),
    defaultAction: t.Intersect([DefaultActionSchema, t.Unknown()]),
    appIdClientRegex: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Cognito user pool configuration.' },
)

export const OpenIDConnectConfigSchema = t.Object(
  {
    issuer: t.Intersect([StringSchema, t.Unknown()]),
    clientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    iatTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    authTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Describes an OpenID Connect (OIDC) configuration.' },
)

export const MapOfStringToStringSchema = t.Record(t.String(), StringSchema)

export const TagValueSchema = t.String({
  pattern: '^[\\s\\w+-=\\.:/@]*$',
  maxLength: 256,
  description: 'The value for the tag.',
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
  description:
    'A map with keys of <code>TagKey</code> objects and values of <code>TagValue</code> objects.',
})

export const CognitoUserPoolConfigSchema = t.Object(
  {
    userPoolId: t.Intersect([StringSchema, t.Unknown()]),
    awsRegion: t.Intersect([StringSchema, t.Unknown()]),
    appIdClientRegex: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Cognito user pool configuration.' },
)

export const TTLSchema = t.Integer({ minimum: 0, maximum: 3600 })

export const LambdaAuthorizerConfigSchema = t.Object(
  {
    authorizerResultTtlInSeconds: t.Optional(t.Intersect([TTLSchema, t.Unknown()])),
    authorizerUri: t.Intersect([StringSchema, t.Unknown()]),
    identityValidationExpression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A <code>LambdaAuthorizerConfig</code> specifies how to authorize AppSync API access when using the <code>AWS_LAMBDA</code> authorizer mode. Be aware that an AppSync API can have only one Lambda authorizer configured at a time.',
  },
)

export const AdditionalAuthenticationProviderSchema = t.Object(
  {
    authenticationType: t.Optional(t.Intersect([AuthenticationTypeSchema, t.Unknown()])),
    openIDConnectConfig: t.Optional(t.Intersect([OpenIDConnectConfigSchema, t.Unknown()])),
    userPoolConfig: t.Optional(t.Intersect([CognitoUserPoolConfigSchema, t.Unknown()])),
    lambdaAuthorizerConfig: t.Optional(t.Intersect([LambdaAuthorizerConfigSchema, t.Unknown()])),
  },
  { description: 'Describes an additional authentication provider.' },
)

export const AdditionalAuthenticationProvidersSchema = t.Array(
  AdditionalAuthenticationProviderSchema,
)

export const GraphQLApiVisibilitySchema = t.UnionEnum(['GLOBAL', 'PRIVATE'], { default: undefined })

export const GraphQLApiTypeSchema = t.UnionEnum(['GRAPHQL', 'MERGED'], { default: undefined })

export const GraphqlApiSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    apiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    authenticationType: t.Optional(t.Intersect([AuthenticationTypeSchema, t.Unknown()])),
    logConfig: t.Optional(t.Intersect([LogConfigSchema, t.Unknown()])),
    userPoolConfig: t.Optional(t.Intersect([UserPoolConfigSchema, t.Unknown()])),
    openIDConnectConfig: t.Optional(t.Intersect([OpenIDConnectConfigSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    uris: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    additionalAuthenticationProviders: t.Optional(
      t.Intersect([AdditionalAuthenticationProvidersSchema, t.Unknown()]),
    ),
    xrayEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    wafWebAclArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lambdaAuthorizerConfig: t.Optional(t.Intersect([LambdaAuthorizerConfigSchema, t.Unknown()])),
    dns: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    visibility: t.Optional(t.Intersect([GraphQLApiVisibilitySchema, t.Unknown()])),
    apiType: t.Optional(t.Intersect([GraphQLApiTypeSchema, t.Unknown()])),
    mergedApiExecutionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ownerContact: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a GraphQL API.' },
)

export const CreateGraphqlApiResponseSchema = t.Object({
  graphqlApi: t.Optional(t.Intersect([GraphqlApiSchema, t.Unknown()])),
})

export const ApiLimitExceededExceptionSchema = t.Unknown()

export const ResolverKindSchema = t.UnionEnum(['UNIT', 'PIPELINE'], { default: undefined })

export const FunctionsIdsSchema = t.Array(StringSchema)

export const PipelineConfigSchema = t.Object(
  { functions: t.Optional(t.Intersect([FunctionsIdsSchema, t.Unknown()])) },
  { description: 'The pipeline configuration for a resolver of kind <code>PIPELINE</code>.' },
)

export const CachingKeysSchema = t.Array(StringSchema)

export const CachingConfigSchema = t.Object(
  {
    ttl: t.Intersect([LongSchema, t.Unknown()]),
    cachingKeys: t.Optional(t.Intersect([CachingKeysSchema, t.Unknown()])),
  },
  { description: 'The caching configuration for a resolver that has caching activated.' },
)

export const ResolverSchema = t.Object(
  {
    typeName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    fieldName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    dataSourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    resolverArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requestMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    responseMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    kind: t.Optional(t.Intersect([ResolverKindSchema, t.Unknown()])),
    pipelineConfig: t.Optional(t.Intersect([PipelineConfigSchema, t.Unknown()])),
    syncConfig: t.Optional(t.Intersect([SyncConfigSchema, t.Unknown()])),
    cachingConfig: t.Optional(t.Intersect([CachingConfigSchema, t.Unknown()])),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
    runtime: t.Optional(AppSyncRuntimeSchema),
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
  },
  { description: 'Describes a resolver.' },
)

export const CreateResolverResponseSchema = t.Object({
  resolver: t.Optional(t.Intersect([ResolverSchema, t.Unknown()])),
})

export const TypeDefinitionFormatSchema = t.UnionEnum(['SDL', 'JSON'], { default: undefined })

export const TypeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    definition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    format: t.Optional(t.Intersect([TypeDefinitionFormatSchema, t.Unknown()])),
  },
  { description: 'Describes a type.' },
)

export const CreateTypeResponseSchema = t.Object({
  type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
})

export const DeleteApiCacheResponseSchema = t.Object(
  {},
  { description: 'Represents the output of a <code>DeleteApiCache</code> operation.' },
)

export const DeleteApiKeyResponseSchema = t.Object({})

export const DeleteDataSourceResponseSchema = t.Object({})

export const DeleteDomainNameResponseSchema = t.Object({})

export const DeleteFunctionResponseSchema = t.Object({})

export const DeleteGraphqlApiResponseSchema = t.Object({})

export const DeleteResolverResponseSchema = t.Object({})

export const DeleteTypeResponseSchema = t.Object({})

export const DisassociateApiResponseSchema = t.Object({})

export const DisassociateMergedGraphqlApiResponseSchema = t.Object({
  sourceApiAssociationStatus: t.Optional(
    t.Intersect([SourceApiAssociationStatusSchema, t.Unknown()]),
  ),
})

export const DisassociateSourceGraphqlApiResponseSchema = t.Object({
  sourceApiAssociationStatus: t.Optional(
    t.Intersect([SourceApiAssociationStatusSchema, t.Unknown()]),
  ),
})

export const EvaluationResultSchema = t.String({
  pattern: '^[\\s\\S]*$',
  minLength: 0,
  maxLength: 65536,
})

export const ErrorMessageSchema = t.String()

export const CodeErrorLineSchema = t.Integer({ maximum: 9007199254740991 })

export const CodeErrorColumnSchema = t.Integer({ maximum: 9007199254740991 })

export const CodeErrorSpanSchema = t.Integer({ maximum: 9007199254740991 })

export const CodeErrorLocationSchema = t.Object(
  {
    line: t.Optional(t.Intersect([CodeErrorLineSchema, t.Unknown()])),
    column: t.Optional(t.Intersect([CodeErrorColumnSchema, t.Unknown()])),
    span: t.Optional(t.Intersect([CodeErrorSpanSchema, t.Unknown()])),
  },
  { description: 'Describes the location of the error in a code sample.' },
)

export const CodeErrorSchema = t.Object(
  {
    errorType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([CodeErrorLocationSchema, t.Unknown()])),
  },
  { description: 'Describes an AppSync error.' },
)

export const CodeErrorsSchema = t.Array(CodeErrorSchema)

export const EvaluateCodeErrorDetailSchema = t.Object(
  {
    message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    codeErrors: t.Optional(t.Intersect([CodeErrorsSchema, t.Unknown()])),
  },
  { description: 'Contains the list of errors from a code evaluation response.' },
)

export const LogsSchema = t.Array(StringSchema)

export const EvaluateCodeResponseSchema = t.Object({
  evaluationResult: t.Optional(t.Intersect([EvaluationResultSchema, t.Unknown()])),
  error: t.Optional(t.Intersect([EvaluateCodeErrorDetailSchema, t.Unknown()])),
  logs: t.Optional(t.Intersect([LogsSchema, t.Unknown()])),
})

export const ErrorDetailSchema = t.Object(
  { message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])) },
  {
    description:
      'Contains the list of errors generated. When using JavaScript, this will apply to the request or response function evaluation.',
  },
)

export const EvaluateMappingTemplateResponseSchema = t.Object({
  evaluationResult: t.Optional(t.Intersect([EvaluationResultSchema, t.Unknown()])),
  error: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  logs: t.Optional(t.Intersect([LogsSchema, t.Unknown()])),
})

export const FlushApiCacheResponseSchema = t.Object(
  {},
  { description: 'Represents the output of a <code>FlushApiCache</code> operation.' },
)

export const GetApiAssociationResponseSchema = t.Object({
  apiAssociation: t.Optional(t.Intersect([ApiAssociationSchema, t.Unknown()])),
})

export const GetApiCacheResponseSchema = t.Object(
  { apiCache: t.Optional(t.Intersect([ApiCacheSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetApiCache</code> operation.' },
)

export const GetDataSourceResponseSchema = t.Object({
  dataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
})

export const GetDomainNameResponseSchema = t.Object({
  domainNameConfig: t.Optional(t.Intersect([DomainNameConfigSchema, t.Unknown()])),
})

export const GetFunctionResponseSchema = t.Object({
  functionConfiguration: t.Optional(t.Intersect([FunctionConfigurationSchema, t.Unknown()])),
})

export const GetGraphqlApiResponseSchema = t.Object({
  graphqlApi: t.Optional(t.Intersect([GraphqlApiSchema, t.Unknown()])),
})

export const BlobSchema = t.String()

export const GetIntrospectionSchemaResponseSchema = t.Object({
  schema: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
})

export const GraphQLSchemaExceptionSchema = t.Unknown()

export const GetResolverResponseSchema = t.Object({
  resolver: t.Optional(t.Intersect([ResolverSchema, t.Unknown()])),
})

export const SchemaStatusSchema = t.UnionEnum(
  ['PROCESSING', 'ACTIVE', 'DELETING', 'FAILED', 'SUCCESS', 'NOT_APPLICABLE'],
  { default: undefined },
)

export const GetSchemaCreationStatusResponseSchema = t.Object({
  status: t.Optional(t.Intersect([SchemaStatusSchema, t.Unknown()])),
  details: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetSourceApiAssociationResponseSchema = t.Object({
  sourceApiAssociation: t.Optional(t.Intersect([SourceApiAssociationSchema, t.Unknown()])),
})

export const GetTypeResponseSchema = t.Object({
  type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
})

export const ApiKeysSchema = t.Array(ApiKeySchema)

export const PaginationTokenSchema = t.String({
  pattern: '[\\\\S]+',
  minLength: 1,
  maxLength: 65536,
})

export const ListApiKeysResponseSchema = t.Object({
  apiKeys: t.Optional(t.Intersect([ApiKeysSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DataSourcesSchema = t.Array(DataSourceSchema)

export const ListDataSourcesResponseSchema = t.Object({
  dataSources: t.Optional(t.Intersect([DataSourcesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DomainNameConfigsSchema = t.Array(DomainNameConfigSchema)

export const ListDomainNamesResponseSchema = t.Object({
  domainNameConfigs: t.Optional(t.Intersect([DomainNameConfigsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const FunctionsSchema = t.Array(FunctionConfigurationSchema)

export const ListFunctionsResponseSchema = t.Object({
  functions: t.Optional(t.Intersect([FunctionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const GraphqlApisSchema = t.Array(GraphqlApiSchema)

export const ListGraphqlApisResponseSchema = t.Object({
  graphqlApis: t.Optional(t.Intersect([GraphqlApisSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ResolversSchema = t.Array(ResolverSchema)

export const ListResolversResponseSchema = t.Object({
  resolvers: t.Optional(t.Intersect([ResolversSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListResolversByFunctionResponseSchema = t.Object({
  resolvers: t.Optional(t.Intersect([ResolversSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SourceApiAssociationSummarySchema = t.Object(
  {
    associationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    associationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    mergedApiId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    mergedApiArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the ARNs and IDs of associations, Merged APIs, and source APIs.' },
)

export const SourceApiAssociationSummaryListSchema = t.Array(SourceApiAssociationSummarySchema)

export const ListSourceApiAssociationsResponseSchema = t.Object({
  sourceApiAssociationSummaries: t.Optional(
    t.Intersect([SourceApiAssociationSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TypeListSchema = t.Array(TypeSchema)

export const ListTypesResponseSchema = t.Object({
  types: t.Optional(t.Intersect([TypeListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTypesByAssociationResponseSchema = t.Object({
  types: t.Optional(t.Intersect([TypeListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const StartSchemaCreationResponseSchema = t.Object({
  status: t.Optional(t.Intersect([SchemaStatusSchema, t.Unknown()])),
})

export const StartSchemaMergeResponseSchema = t.Object({
  sourceApiAssociationStatus: t.Optional(
    t.Intersect([SourceApiAssociationStatusSchema, t.Unknown()]),
  ),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[ a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
  description: 'The key for the tag.',
})

export const UpdateApiCacheResponseSchema = t.Object(
  { apiCache: t.Optional(t.Intersect([ApiCacheSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>UpdateApiCache</code> operation.' },
)

export const UpdateApiKeyResponseSchema = t.Object({
  apiKey: t.Optional(t.Intersect([ApiKeySchema, t.Unknown()])),
})

export const UpdateDataSourceResponseSchema = t.Object({
  dataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
})

export const UpdateDomainNameResponseSchema = t.Object({
  domainNameConfig: t.Optional(t.Intersect([DomainNameConfigSchema, t.Unknown()])),
})

export const UpdateFunctionResponseSchema = t.Object({
  functionConfiguration: t.Optional(t.Intersect([FunctionConfigurationSchema, t.Unknown()])),
})

export const UpdateGraphqlApiResponseSchema = t.Object({
  graphqlApi: t.Optional(t.Intersect([GraphqlApiSchema, t.Unknown()])),
})

export const UpdateResolverResponseSchema = t.Object({
  resolver: t.Optional(t.Intersect([ResolverSchema, t.Unknown()])),
})

export const UpdateSourceApiAssociationResponseSchema = t.Object({
  sourceApiAssociation: t.Optional(t.Intersect([SourceApiAssociationSchema, t.Unknown()])),
})

export const UpdateTypeResponseSchema = t.Object({
  type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
})

export const AssociateApiRequestSchema = t.Object(
  { apiId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'AssociateApiRequest' },
)

export const AssociateMergedGraphqlApiRequestSchema = t.Object(
  {
    mergedApiIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiAssociationConfig: t.Optional(
      t.Intersect([SourceApiAssociationConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'AssociateMergedGraphqlApiRequest' },
)

export const AssociateSourceGraphqlApiRequestSchema = t.Object(
  {
    sourceApiIdentifier: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiAssociationConfig: t.Optional(
      t.Intersect([SourceApiAssociationConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'AssociateSourceGraphqlApiRequest' },
)

export const BooleanValueSchema = t.Boolean()

export const ContextSchema = t.String({ pattern: '^[\\s\\S]*$', minLength: 2, maxLength: 28000 })

export const CreateApiCacheRequestSchema = t.Object(
  {
    ttl: t.Intersect([LongSchema, t.Unknown()]),
    transitEncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    atRestEncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    apiCachingBehavior: t.Intersect([ApiCachingBehaviorSchema, t.Unknown()]),
    type: t.Intersect([ApiCacheTypeSchema, t.Unknown()]),
  },
  {
    title: 'CreateApiCacheRequest',
    description: 'Represents the input of a <code>CreateApiCache</code> operation.',
  },
)

export const CreateApiKeyRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    expires: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { title: 'CreateApiKeyRequest' },
)

export const CreateDataSourceRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Intersect([DataSourceTypeSchema, t.Unknown()]),
    serviceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dynamodbConfig: t.Optional(t.Intersect([DynamodbDataSourceConfigSchema, t.Unknown()])),
    lambdaConfig: t.Optional(t.Intersect([LambdaDataSourceConfigSchema, t.Unknown()])),
    elasticsearchConfig: t.Optional(
      t.Intersect([ElasticsearchDataSourceConfigSchema, t.Unknown()]),
    ),
    openSearchServiceConfig: t.Optional(
      t.Intersect([OpenSearchServiceDataSourceConfigSchema, t.Unknown()]),
    ),
    httpConfig: t.Optional(t.Intersect([HttpDataSourceConfigSchema, t.Unknown()])),
    relationalDatabaseConfig: t.Optional(
      t.Intersect([RelationalDatabaseDataSourceConfigSchema, t.Unknown()]),
    ),
    eventBridgeConfig: t.Optional(t.Intersect([EventBridgeDataSourceConfigSchema, t.Unknown()])),
  },
  { title: 'CreateDataSourceRequest' },
)

export const CreateDomainNameRequestSchema = t.Object(
  {
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    certificateArn: t.Intersect([CertificateArnSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'CreateDomainNameRequest' },
)

export const CreateFunctionRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataSourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    requestMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    responseMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    functionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    syncConfig: t.Optional(SyncConfigSchema),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
    runtime: t.Optional(AppSyncRuntimeSchema),
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
  },
  { title: 'CreateFunctionRequest' },
)

export const CreateGraphqlApiRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    logConfig: t.Optional(t.Intersect([LogConfigSchema, t.Unknown()])),
    authenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
    userPoolConfig: t.Optional(t.Intersect([UserPoolConfigSchema, t.Unknown()])),
    openIDConnectConfig: t.Optional(t.Intersect([OpenIDConnectConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    additionalAuthenticationProviders: t.Optional(
      t.Intersect([AdditionalAuthenticationProvidersSchema, t.Unknown()]),
    ),
    xrayEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    lambdaAuthorizerConfig: t.Optional(t.Intersect([LambdaAuthorizerConfigSchema, t.Unknown()])),
    visibility: t.Optional(t.Intersect([GraphQLApiVisibilitySchema, t.Unknown()])),
    apiType: t.Optional(t.Intersect([GraphQLApiTypeSchema, t.Unknown()])),
    mergedApiExecutionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ownerContact: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateGraphqlApiRequest' },
)

export const CreateResolverRequestSchema = t.Object(
  {
    fieldName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    dataSourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    requestMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    responseMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    kind: t.Optional(t.Intersect([ResolverKindSchema, t.Unknown()])),
    pipelineConfig: t.Optional(t.Intersect([PipelineConfigSchema, t.Unknown()])),
    syncConfig: t.Optional(t.Intersect([SyncConfigSchema, t.Unknown()])),
    cachingConfig: t.Optional(t.Intersect([CachingConfigSchema, t.Unknown()])),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
    runtime: t.Optional(AppSyncRuntimeSchema),
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
  },
  { title: 'CreateResolverRequest' },
)

export const CreateTypeRequestSchema = t.Object(
  {
    definition: t.Intersect([StringSchema, t.Unknown()]),
    format: t.Intersect([TypeDefinitionFormatSchema, t.Unknown()]),
  },
  { title: 'CreateTypeRequest' },
)

export const DeleteApiCacheRequestSchema = t.Object(
  {},
  {
    title: 'DeleteApiCacheRequest',
    description: 'Represents the input of a <code>DeleteApiCache</code> operation.',
  },
)

export const DeleteApiKeyRequestSchema = t.Object({}, { title: 'DeleteApiKeyRequest' })

export const DeleteDataSourceRequestSchema = t.Object({}, { title: 'DeleteDataSourceRequest' })

export const DeleteDomainNameRequestSchema = t.Object({}, { title: 'DeleteDomainNameRequest' })

export const DeleteFunctionRequestSchema = t.Object({}, { title: 'DeleteFunctionRequest' })

export const DeleteGraphqlApiRequestSchema = t.Object({}, { title: 'DeleteGraphqlApiRequest' })

export const DeleteResolverRequestSchema = t.Object({}, { title: 'DeleteResolverRequest' })

export const DeleteTypeRequestSchema = t.Object({}, { title: 'DeleteTypeRequest' })

export const DisassociateApiRequestSchema = t.Object({}, { title: 'DisassociateApiRequest' })

export const DisassociateMergedGraphqlApiRequestSchema = t.Object(
  {},
  { title: 'DisassociateMergedGraphqlApiRequest' },
)

export const DisassociateSourceGraphqlApiRequestSchema = t.Object(
  {},
  { title: 'DisassociateSourceGraphqlApiRequest' },
)

export const EvaluateCodeRequestSchema = t.Object(
  {
    runtime: t.Intersect([AppSyncRuntimeSchema, t.Unknown()]),
    code: t.Intersect([CodeSchema, t.Unknown()]),
    context: t.Intersect([ContextSchema, t.Unknown()]),
    function: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'EvaluateCodeRequest' },
)

export const TemplateSchema = t.String({ pattern: '^[\\s\\S]*$', minLength: 2, maxLength: 65536 })

export const EvaluateMappingTemplateRequestSchema = t.Object(
  {
    template: t.Intersect([TemplateSchema, t.Unknown()]),
    context: t.Intersect([ContextSchema, t.Unknown()]),
  },
  { title: 'EvaluateMappingTemplateRequest' },
)

export const FlushApiCacheRequestSchema = t.Object(
  {},
  {
    title: 'FlushApiCacheRequest',
    description: 'Represents the input of a <code>FlushApiCache</code> operation.',
  },
)

export const GetApiAssociationRequestSchema = t.Object({}, { title: 'GetApiAssociationRequest' })

export const GetApiCacheRequestSchema = t.Object(
  {},
  {
    title: 'GetApiCacheRequest',
    description: 'Represents the input of a <code>GetApiCache</code> operation.',
  },
)

export const GetDataSourceRequestSchema = t.Object({}, { title: 'GetDataSourceRequest' })

export const GetDomainNameRequestSchema = t.Object({}, { title: 'GetDomainNameRequest' })

export const GetFunctionRequestSchema = t.Object({}, { title: 'GetFunctionRequest' })

export const GetGraphqlApiRequestSchema = t.Object({}, { title: 'GetGraphqlApiRequest' })

export const OutputTypeSchema = t.UnionEnum(['SDL', 'JSON'], { default: undefined })

export const GetIntrospectionSchemaRequestSchema = t.Object(
  {},
  { title: 'GetIntrospectionSchemaRequest' },
)

export const GetResolverRequestSchema = t.Object({}, { title: 'GetResolverRequest' })

export const GetSchemaCreationStatusRequestSchema = t.Object(
  {},
  { title: 'GetSchemaCreationStatusRequest' },
)

export const GetSourceApiAssociationRequestSchema = t.Object(
  {},
  { title: 'GetSourceApiAssociationRequest' },
)

export const GetTypeRequestSchema = t.Object({}, { title: 'GetTypeRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 25 })

export const ListApiKeysRequestSchema = t.Object({}, { title: 'ListApiKeysRequest' })

export const ListDataSourcesRequestSchema = t.Object({}, { title: 'ListDataSourcesRequest' })

export const ListDomainNamesRequestSchema = t.Object({}, { title: 'ListDomainNamesRequest' })

export const ListFunctionsRequestSchema = t.Object({}, { title: 'ListFunctionsRequest' })

export const OwnershipSchema = t.UnionEnum(['CURRENT_ACCOUNT', 'OTHER_ACCOUNTS'], {
  default: undefined,
})

export const ListGraphqlApisRequestSchema = t.Object({}, { title: 'ListGraphqlApisRequest' })

export const ListResolversByFunctionRequestSchema = t.Object(
  {},
  { title: 'ListResolversByFunctionRequest' },
)

export const ListResolversRequestSchema = t.Object({}, { title: 'ListResolversRequest' })

export const ListSourceApiAssociationsRequestSchema = t.Object(
  {},
  { title: 'ListSourceApiAssociationsRequest' },
)

export const ResourceArnSchema = t.String({
  pattern: '^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis/[0-9A-Za-z_-]{26}$',
  minLength: 70,
  maxLength: 75,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTypesByAssociationRequestSchema = t.Object(
  {},
  { title: 'ListTypesByAssociationRequest' },
)

export const ListTypesRequestSchema = t.Object({}, { title: 'ListTypesRequest' })

export const StartSchemaCreationRequestSchema = t.Object(
  { definition: t.Intersect([BlobSchema, t.Unknown()]) },
  { title: 'StartSchemaCreationRequest' },
)

export const StartSchemaMergeRequestSchema = t.Object({}, { title: 'StartSchemaMergeRequest' })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateApiCacheRequestSchema = t.Object(
  {
    ttl: t.Intersect([LongSchema, t.Unknown()]),
    apiCachingBehavior: t.Intersect([ApiCachingBehaviorSchema, t.Unknown()]),
    type: t.Intersect([ApiCacheTypeSchema, t.Unknown()]),
  },
  {
    title: 'UpdateApiCacheRequest',
    description: 'Represents the input of a <code>UpdateApiCache</code> operation.',
  },
)

export const UpdateApiKeyRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    expires: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { title: 'UpdateApiKeyRequest' },
)

export const UpdateDataSourceRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Intersect([DataSourceTypeSchema, t.Unknown()]),
    serviceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dynamodbConfig: t.Optional(t.Intersect([DynamodbDataSourceConfigSchema, t.Unknown()])),
    lambdaConfig: t.Optional(t.Intersect([LambdaDataSourceConfigSchema, t.Unknown()])),
    elasticsearchConfig: t.Optional(
      t.Intersect([ElasticsearchDataSourceConfigSchema, t.Unknown()]),
    ),
    openSearchServiceConfig: t.Optional(
      t.Intersect([OpenSearchServiceDataSourceConfigSchema, t.Unknown()]),
    ),
    httpConfig: t.Optional(t.Intersect([HttpDataSourceConfigSchema, t.Unknown()])),
    relationalDatabaseConfig: t.Optional(
      t.Intersect([RelationalDatabaseDataSourceConfigSchema, t.Unknown()]),
    ),
    eventBridgeConfig: t.Optional(t.Intersect([EventBridgeDataSourceConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateDataSourceRequest' },
)

export const UpdateDomainNameRequestSchema = t.Object(
  { description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])) },
  { title: 'UpdateDomainNameRequest' },
)

export const UpdateFunctionRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataSourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    requestMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    responseMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    functionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    syncConfig: t.Optional(SyncConfigSchema),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
    runtime: t.Optional(AppSyncRuntimeSchema),
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
  },
  { title: 'UpdateFunctionRequest' },
)

export const UpdateGraphqlApiRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    logConfig: t.Optional(t.Intersect([LogConfigSchema, t.Unknown()])),
    authenticationType: t.Optional(t.Intersect([AuthenticationTypeSchema, t.Unknown()])),
    userPoolConfig: t.Optional(t.Intersect([UserPoolConfigSchema, t.Unknown()])),
    openIDConnectConfig: t.Optional(t.Intersect([OpenIDConnectConfigSchema, t.Unknown()])),
    additionalAuthenticationProviders: t.Optional(
      t.Intersect([AdditionalAuthenticationProvidersSchema, t.Unknown()]),
    ),
    xrayEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    lambdaAuthorizerConfig: t.Optional(t.Intersect([LambdaAuthorizerConfigSchema, t.Unknown()])),
    mergedApiExecutionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ownerContact: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateGraphqlApiRequest' },
)

export const UpdateResolverRequestSchema = t.Object(
  {
    dataSourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    requestMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    responseMappingTemplate: t.Optional(t.Intersect([MappingTemplateSchema, t.Unknown()])),
    kind: t.Optional(t.Intersect([ResolverKindSchema, t.Unknown()])),
    pipelineConfig: t.Optional(t.Intersect([PipelineConfigSchema, t.Unknown()])),
    syncConfig: t.Optional(t.Intersect([SyncConfigSchema, t.Unknown()])),
    cachingConfig: t.Optional(t.Intersect([CachingConfigSchema, t.Unknown()])),
    maxBatchSize: t.Optional(t.Intersect([MaxBatchSizeSchema, t.Unknown()])),
    runtime: t.Optional(AppSyncRuntimeSchema),
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
  },
  { title: 'UpdateResolverRequest' },
)

export const UpdateSourceApiAssociationRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceApiAssociationConfig: t.Optional(
      t.Intersect([SourceApiAssociationConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSourceApiAssociationRequest' },
)

export const UpdateTypeRequestSchema = t.Object(
  {
    definition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    format: t.Intersect([TypeDefinitionFormatSchema, t.Unknown()]),
  },
  { title: 'UpdateTypeRequest' },
)
