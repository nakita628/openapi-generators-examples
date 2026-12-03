import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '^(\\*[\\w\\d-]*\\.)?([\\w\\d-]+\\.)+[\\w\\d-]+$',
  minLength: 1,
  maxLength: 253,
})

export type DomainName = Static<typeof DomainNameSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AssociationStatusSchema = Type.Union(
  [Type.Literal('PROCESSING'), Type.Literal('FAILED'), Type.Literal('SUCCESS')],
  { ref: 'AssociationStatus' },
)

export type AssociationStatus = Static<typeof AssociationStatusSchema>

export const ApiAssociationSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The domain name.' })]),
    ),
    apiId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The API ID.' })])),
    associationStatus: Type.Optional(
      Type.Intersect([
        AssociationStatusSchema,
        Type.Any({
          description:
            '<p>Identifies the status of an association.</p> <ul> <li> <p> <b>PROCESSING</b>: The API association is being created. You cannot modify association requests during processing.</p> </li> <li> <p> <b>SUCCESS</b>: The API association was successful. You can modify associations after success.</p> </li> <li> <p> <b>FAILED</b>: The API association has failed. You can modify associations after failure.</p> </li> </ul>',
        }),
      ]),
    ),
    deploymentDetail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Details about the last deployment status.' }),
      ]),
    ),
  },
  { ref: 'ApiAssociation', description: 'Describes an <code>ApiAssociation</code> object.' },
)

export type ApiAssociation = Static<typeof ApiAssociationSchema>

export const AssociateApiResponseSchema = Type.Object(
  {
    apiAssociation: Type.Optional(
      Type.Intersect([
        ApiAssociationSchema,
        Type.Any({ description: 'The <code>ApiAssociation</code> object.' }),
      ]),
    ),
  },
  { ref: 'AssociateApiResponse' },
)

export type AssociateApiResponse = Static<typeof AssociateApiResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const MergeTypeSchema = Type.Union(
  [Type.Literal('MANUAL_MERGE'), Type.Literal('AUTO_MERGE')],
  { ref: 'MergeType' },
)

export type MergeType = Static<typeof MergeTypeSchema>

export const SourceApiAssociationConfigSchema = Type.Object(
  {
    mergeType: Type.Optional(
      Type.Intersect([
        MergeTypeSchema,
        Type.Any({
          description:
            '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceApiAssociationConfig',
    description: 'Describes properties used to specify configurations related to a source API.',
  },
)

export type SourceApiAssociationConfig = Static<typeof SourceApiAssociationConfigSchema>

export const SourceApiAssociationStatusSchema = Type.Union(
  [
    Type.Literal('MERGE_SCHEDULED'),
    Type.Literal('MERGE_FAILED'),
    Type.Literal('MERGE_SUCCESS'),
    Type.Literal('MERGE_IN_PROGRESS'),
    Type.Literal('AUTO_MERGE_SCHEDULE_FAILED'),
    Type.Literal('DELETION_SCHEDULED'),
    Type.Literal('DELETION_IN_PROGRESS'),
    Type.Literal('DELETION_FAILED'),
  ],
  { ref: 'SourceApiAssociationStatus' },
)

export type SourceApiAssociationStatus = Static<typeof SourceApiAssociationStatusSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const SourceApiAssociationSchema = Type.Object(
  {
    associationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID generated by the AppSync service for the source API association.',
        }),
      ]),
    ),
    associationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the source API association.' }),
      ]),
    ),
    sourceApiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the AppSync source API.' }),
      ]),
    ),
    sourceApiArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the AppSync source API.' }),
      ]),
    ),
    mergedApiArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the AppSync Merged API.' }),
      ]),
    ),
    mergedApiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the AppSync Merged API.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description field.' })]),
    ),
    sourceApiAssociationConfig: Type.Optional(
      Type.Intersect([
        SourceApiAssociationConfigSchema,
        Type.Any({ description: 'The <code>SourceApiAssociationConfig</code> object data.' }),
      ]),
    ),
    sourceApiAssociationStatus: Type.Optional(
      Type.Intersect([
        SourceApiAssociationStatusSchema,
        Type.Any({ description: 'The state of the source API association.' }),
      ]),
    ),
    sourceApiAssociationStatusDetail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The detailed message related to the current state of the source API association.',
        }),
      ]),
    ),
    lastSuccessfulMergeDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The datetime value of the last successful merge of the source API association. The result will be in UTC format and your local time zone.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceApiAssociation',
    description:
      '<p>Describes the configuration of a source API. A source API is a GraphQL API that is linked to a merged API. There can be multiple source APIs attached to each merged API. When linked to a merged API, the source API\'s schema, data sources, and resolvers will be combined with other linked source API data to form a new, singular API. </p> <p>Source APIs can originate from your account or from other accounts via Amazon Web Services Resource Access Manager. For more information about sharing resources from other accounts, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/what-is.html">What is Amazon Web Services Resource Access Manager?</a> in the <i>Amazon Web Services Resource Access Manager</i> guide.</p>',
  },
)

export type SourceApiAssociation = Static<typeof SourceApiAssociationSchema>

export const AssociateMergedGraphqlApiResponseSchema = Type.Object(
  {
    sourceApiAssociation: Type.Optional(
      Type.Intersect([
        SourceApiAssociationSchema,
        Type.Any({ description: 'The <code>SourceApiAssociation</code> object data.' }),
      ]),
    ),
  },
  { ref: 'AssociateMergedGraphqlApiResponse' },
)

export type AssociateMergedGraphqlApiResponse = Static<
  typeof AssociateMergedGraphqlApiResponseSchema
>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const AssociateSourceGraphqlApiResponseSchema = Type.Object(
  {
    sourceApiAssociation: Type.Optional(
      Type.Intersect([
        SourceApiAssociationSchema,
        Type.Any({ description: 'The <code>SourceApiAssociation</code> object data.' }),
      ]),
    ),
  },
  { ref: 'AssociateSourceGraphqlApiResponse' },
)

export type AssociateSourceGraphqlApiResponse = Static<
  typeof AssociateSourceGraphqlApiResponseSchema
>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ApiCachingBehaviorSchema = Type.Union(
  [Type.Literal('FULL_REQUEST_CACHING'), Type.Literal('PER_RESOLVER_CACHING')],
  { ref: 'ApiCachingBehavior' },
)

export type ApiCachingBehavior = Static<typeof ApiCachingBehaviorSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ApiCacheTypeSchema = Type.Union(
  [
    Type.Literal('T2_SMALL'),
    Type.Literal('T2_MEDIUM'),
    Type.Literal('R4_LARGE'),
    Type.Literal('R4_XLARGE'),
    Type.Literal('R4_2XLARGE'),
    Type.Literal('R4_4XLARGE'),
    Type.Literal('R4_8XLARGE'),
    Type.Literal('SMALL'),
    Type.Literal('MEDIUM'),
    Type.Literal('LARGE'),
    Type.Literal('XLARGE'),
    Type.Literal('LARGE_2X'),
    Type.Literal('LARGE_4X'),
    Type.Literal('LARGE_8X'),
    Type.Literal('LARGE_12X'),
  ],
  { ref: 'ApiCacheType' },
)

export type ApiCacheType = Static<typeof ApiCacheTypeSchema>

export const ApiCacheStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('MODIFYING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ApiCacheStatus' },
)

export type ApiCacheStatus = Static<typeof ApiCacheStatusSchema>

export const ApiCacheSchema = Type.Object(
  {
    ttl: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
        }),
      ]),
    ),
    apiCachingBehavior: Type.Optional(
      Type.Intersect([
        ApiCachingBehaviorSchema,
        Type.Any({
          description:
            '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
        }),
      ]),
    ),
    transitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Transit encryption flag when connecting to cache. You cannot update this setting after creation.',
        }),
      ]),
    ),
    atRestEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'At-rest encryption flag for cache. You cannot update this setting after creation.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ApiCacheTypeSchema,
        Type.Any({
          description:
            '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ApiCacheStatusSchema,
        Type.Any({
          description:
            '<p>The cache instance status.</p> <ul> <li> <p> <b>AVAILABLE</b>: The instance is available for use.</p> </li> <li> <p> <b>CREATING</b>: The instance is currently creating.</p> </li> <li> <p> <b>DELETING</b>: The instance is currently deleting.</p> </li> <li> <p> <b>MODIFYING</b>: The instance is currently modifying.</p> </li> <li> <p> <b>FAILED</b>: The instance has failed creation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ApiCache', description: 'The <code>ApiCache</code> object.' },
)

export type ApiCache = Static<typeof ApiCacheSchema>

export const CreateApiCacheResponseSchema = Type.Object(
  {
    apiCache: Type.Optional(
      Type.Intersect([
        ApiCacheSchema,
        Type.Any({ description: 'The <code>ApiCache</code> object.' }),
      ]),
    ),
  },
  {
    ref: 'CreateApiCacheResponse',
    description: 'Represents the output of a <code>CreateApiCache</code> operation.',
  },
)

export type CreateApiCacheResponse = Static<typeof CreateApiCacheResponseSchema>

export const ApiKeySchema = Type.Object(
  {
    id: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The API key ID.' })])),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the purpose of the API key.' }),
      ]),
    ),
    expires: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The time after which the API key expires. The date is represented as seconds since the epoch, rounded down to the nearest hour.',
        }),
      ]),
    ),
    deletes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The time after which the API key is deleted. The date is represented as seconds since the epoch, rounded down to the nearest hour.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApiKey',
    description:
      "<p>Describes an API key.</p> <p>Customers invoke AppSync GraphQL API operations with API keys as an identity mechanism. There are two key versions:</p> <p> <b>da1</b>: We introduced this version at launch in November 2017. These keys always expire after 7 days. Amazon DynamoDB TTL manages key expiration. These keys ceased to be valid after February 21, 2018, and they should no longer be used.</p> <ul> <li> <p> <code>ListApiKeys</code> returns the expiration time in milliseconds.</p> </li> <li> <p> <code>CreateApiKey</code> returns the expiration time in milliseconds.</p> </li> <li> <p> <code>UpdateApiKey</code> is not available for this key version.</p> </li> <li> <p> <code>DeleteApiKey</code> deletes the item from the table.</p> </li> <li> <p>Expiration is stored in DynamoDB as milliseconds. This results in a bug where keys are not automatically deleted because DynamoDB expects the TTL to be stored in seconds. As a one-time action, we deleted these keys from the table on February 21, 2018.</p> </li> </ul> <p> <b>da2</b>: We introduced this version in February 2018 when AppSync added support to extend key expiration.</p> <ul> <li> <p> <code>ListApiKeys</code> returns the expiration time and deletion time in seconds.</p> </li> <li> <p> <code>CreateApiKey</code> returns the expiration time and deletion time in seconds and accepts a user-provided expiration time in seconds.</p> </li> <li> <p> <code>UpdateApiKey</code> returns the expiration time and and deletion time in seconds and accepts a user-provided expiration time in seconds. Expired API keys are kept for 60 days after the expiration time. You can update the key expiration time as long as the key isn't deleted.</p> </li> <li> <p> <code>DeleteApiKey</code> deletes the item from the table.</p> </li> <li> <p>Expiration is stored in DynamoDB as seconds. After the expiration time, using the key to authenticate will fail. However, you can reinstate the key before deletion.</p> </li> <li> <p>Deletion is stored in DynamoDB as seconds. The key is deleted after deletion time.</p> </li> </ul>",
  },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const CreateApiKeyResponseSchema = Type.Object(
  {
    apiKey: Type.Optional(
      Type.Intersect([ApiKeySchema, Type.Any({ description: 'The API key.' })]),
    ),
  },
  { ref: 'CreateApiKeyResponse' },
)

export type CreateApiKeyResponse = Static<typeof CreateApiKeyResponseSchema>

export const ApiKeyLimitExceededExceptionSchema = Type.Any({ ref: 'ApiKeyLimitExceededException' })

export type ApiKeyLimitExceededException = Static<typeof ApiKeyLimitExceededExceptionSchema>

export const ApiKeyValidityOutOfBoundsExceptionSchema = Type.Any({
  ref: 'ApiKeyValidityOutOfBoundsException',
})

export type ApiKeyValidityOutOfBoundsException = Static<
  typeof ApiKeyValidityOutOfBoundsExceptionSchema
>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '[_A-Za-z][_0-9A-Za-z]*',
  minLength: 1,
  maxLength: 65536,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const DataSourceTypeSchema = Type.Union(
  [
    Type.Literal('AWS_LAMBDA'),
    Type.Literal('AMAZON_DYNAMODB'),
    Type.Literal('AMAZON_ELASTICSEARCH'),
    Type.Literal('NONE'),
    Type.Literal('HTTP'),
    Type.Literal('RELATIONAL_DATABASE'),
    Type.Literal('AMAZON_OPENSEARCH_SERVICE'),
    Type.Literal('AMAZON_EVENTBRIDGE'),
  ],
  { ref: 'DataSourceType' },
)

export type DataSourceType = Static<typeof DataSourceTypeSchema>

export const DeltaSyncConfigSchema = Type.Object(
  {
    baseTableTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The number of minutes that an Item is stored in the data source.',
        }),
      ]),
    ),
    deltaSyncTableName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Delta Sync table name.' })]),
    ),
    deltaSyncTableTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of minutes that a Delta Sync log entry is stored in the Delta Sync table.',
        }),
      ]),
    ),
  },
  { ref: 'DeltaSyncConfig', description: 'Describes a Delta Sync configuration.' },
)

export type DeltaSyncConfig = Static<typeof DeltaSyncConfigSchema>

export const DynamodbDataSourceConfigSchema = Type.Object(
  {
    tableName: Type.Intersect([StringSchema, Type.Any({ description: 'The table name.' })]),
    awsRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services Region.' }),
    ]),
    useCallerCredentials: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Set to TRUE to use Amazon Cognito credentials with this data source.',
        }),
      ]),
    ),
    deltaSyncConfig: Type.Optional(
      Type.Intersect([
        DeltaSyncConfigSchema,
        Type.Any({ description: 'The <code>DeltaSyncConfig</code> for a versioned data source.' }),
      ]),
    ),
    versioned: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to TRUE to use Conflict Detection and Resolution with this data source.',
        }),
      ]),
    ),
  },
  {
    ref: 'DynamodbDataSourceConfig',
    description: 'Describes an Amazon DynamoDB data source configuration.',
  },
)

export type DynamodbDataSourceConfig = Static<typeof DynamodbDataSourceConfigSchema>

export const LambdaDataSourceConfigSchema = Type.Object(
  {
    lambdaFunctionArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the Lambda function.' }),
    ]),
  },
  { ref: 'LambdaDataSourceConfig', description: 'Describes an Lambda data source configuration.' },
)

export type LambdaDataSourceConfig = Static<typeof LambdaDataSourceConfigSchema>

export const ElasticsearchDataSourceConfigSchema = Type.Object(
  {
    endpoint: Type.Intersect([StringSchema, Type.Any({ description: 'The endpoint.' })]),
    awsRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services Region.' }),
    ]),
  },
  {
    ref: 'ElasticsearchDataSourceConfig',
    description:
      '<p>Describes an OpenSearch data source configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>OpenSearchServiceDataSourceConfig</a> to specify an OpenSearch data source.</p>',
  },
)

export type ElasticsearchDataSourceConfig = Static<typeof ElasticsearchDataSourceConfigSchema>

export const OpenSearchServiceDataSourceConfigSchema = Type.Object(
  {
    endpoint: Type.Intersect([StringSchema, Type.Any({ description: 'The endpoint.' })]),
    awsRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services Region.' }),
    ]),
  },
  {
    ref: 'OpenSearchServiceDataSourceConfig',
    description: 'Describes an OpenSearch data source configuration.',
  },
)

export type OpenSearchServiceDataSourceConfig = Static<
  typeof OpenSearchServiceDataSourceConfigSchema
>

export const AuthorizationTypeSchema = Type.Literal('AWS_IAM', { ref: 'AuthorizationType' })

export type AuthorizationType = Static<typeof AuthorizationTypeSchema>

export const AwsIamConfigSchema = Type.Object(
  {
    signingRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The signing Amazon Web Services Region for IAM authorization.' }),
      ]),
    ),
    signingServiceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The signing service name for IAM authorization.' }),
      ]),
    ),
  },
  { ref: 'AwsIamConfig', description: 'The Identity and Access Management (IAM) configuration.' },
)

export type AwsIamConfig = Static<typeof AwsIamConfigSchema>

export const AuthorizationConfigSchema = Type.Object(
  {
    authorizationType: Type.Intersect([
      AuthorizationTypeSchema,
      Type.Any({
        description:
          '<p>The authorization type that the HTTP endpoint requires.</p> <ul> <li> <p> <b>AWS_IAM</b>: The authorization type is Signature Version 4 (SigV4).</p> </li> </ul>',
      }),
    ]),
    awsIamConfig: Type.Optional(
      Type.Intersect([
        AwsIamConfigSchema,
        Type.Any({ description: 'The Identity and Access Management (IAM) settings.' }),
      ]),
    ),
  },
  {
    ref: 'AuthorizationConfig',
    description:
      'The authorization configuration in case the HTTP endpoint requires authorization.',
  },
)

export type AuthorizationConfig = Static<typeof AuthorizationConfigSchema>

export const HttpDataSourceConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The HTTP URL endpoint. You can specify either the domain name or IP, and port combination, and the URL scheme must be HTTP or HTTPS. If you don't specify the port, AppSync uses the default port 80 for the HTTP endpoint and port 443 for HTTPS endpoints.",
        }),
      ]),
    ),
    authorizationConfig: Type.Optional(
      Type.Intersect([
        AuthorizationConfigSchema,
        Type.Any({
          description:
            'The authorization configuration in case the HTTP endpoint requires authorization.',
        }),
      ]),
    ),
  },
  { ref: 'HttpDataSourceConfig', description: 'Describes an HTTP data source configuration.' },
)

export type HttpDataSourceConfig = Static<typeof HttpDataSourceConfigSchema>

export const RelationalDatabaseSourceTypeSchema = Type.Literal('RDS_HTTP_ENDPOINT', {
  ref: 'RelationalDatabaseSourceType',
})

export type RelationalDatabaseSourceType = Static<typeof RelationalDatabaseSourceTypeSchema>

export const RdsHttpEndpointConfigSchema = Type.Object(
  {
    awsRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Web Services Region for Amazon RDS HTTP endpoint.' }),
      ]),
    ),
    dbClusterIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon RDS cluster Amazon Resource Name (ARN).' }),
      ]),
    ),
    databaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Logical database name.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Logical schema name.' })]),
    ),
    awsSecretStoreArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Web Services secret store Amazon Resource Name (ARN) for database credentials.',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsHttpEndpointConfig',
    description: 'The Amazon Relational Database Service (Amazon RDS) HTTP endpoint configuration.',
  },
)

export type RdsHttpEndpointConfig = Static<typeof RdsHttpEndpointConfigSchema>

export const RelationalDatabaseDataSourceConfigSchema = Type.Object(
  {
    relationalDatabaseSourceType: Type.Optional(
      Type.Intersect([
        RelationalDatabaseSourceTypeSchema,
        Type.Any({
          description:
            '<p>Source type for the relational database.</p> <ul> <li> <p> <b>RDS_HTTP_ENDPOINT</b>: The relational database source type is an Amazon Relational Database Service (Amazon RDS) HTTP endpoint.</p> </li> </ul>',
        }),
      ]),
    ),
    rdsHttpEndpointConfig: Type.Optional(
      Type.Intersect([
        RdsHttpEndpointConfigSchema,
        Type.Any({ description: 'Amazon RDS HTTP endpoint settings.' }),
      ]),
    ),
  },
  {
    ref: 'RelationalDatabaseDataSourceConfig',
    description: 'Describes a relational database data source configuration.',
  },
)

export type RelationalDatabaseDataSourceConfig = Static<
  typeof RelationalDatabaseDataSourceConfigSchema
>

export const EventBridgeDataSourceConfigSchema = Type.Object(
  {
    eventBusArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN of the event bus. For more information about event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html">Amazon EventBridge event buses</a>.',
      }),
    ]),
  },
  {
    ref: 'EventBridgeDataSourceConfig',
    description: 'Describes an Amazon EventBridge bus data source configuration.',
  },
)

export type EventBridgeDataSourceConfig = Static<typeof EventBridgeDataSourceConfigSchema>

export const DataSourceSchema = Type.Object(
  {
    dataSourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The data source Amazon Resource Name (ARN).' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the data source.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the data source.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DataSourceTypeSchema,
        Type.Any({
          description:
            "<p>The type of the data source.</p> <ul> <li> <p> <b>AWS_LAMBDA</b>: The data source is an Lambda function.</p> </li> <li> <p> <b>AMAZON_DYNAMODB</b>: The data source is an Amazon DynamoDB table.</p> </li> <li> <p> <b>AMAZON_ELASTICSEARCH</b>: The data source is an Amazon OpenSearch Service domain.</p> </li> <li> <p> <b>AMAZON_OPENSEARCH_SERVICE</b>: The data source is an Amazon OpenSearch Service domain.</p> </li> <li> <p> <b>AMAZON_EVENTBRIDGE</b>: The data source is an Amazon EventBridge configuration.</p> </li> <li> <p> <b>NONE</b>: There is no data source. Use this type when you want to invoke a GraphQL operation without connecting to a data source, such as when you're performing data transformation with resolvers or invoking a subscription from a mutation.</p> </li> <li> <p> <b>HTTP</b>: The data source is an HTTP endpoint.</p> </li> <li> <p> <b>RELATIONAL_DATABASE</b>: The data source is a relational database.</p> </li> </ul>",
        }),
      ]),
    ),
    serviceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Identity and Access Management (IAM) service role Amazon Resource Name (ARN) for the data source. The system assumes this role when accessing the data source.',
        }),
      ]),
    ),
    dynamodbConfig: Type.Optional(
      Type.Intersect([
        DynamodbDataSourceConfigSchema,
        Type.Any({ description: 'DynamoDB settings.' }),
      ]),
    ),
    lambdaConfig: Type.Optional(
      Type.Intersect([LambdaDataSourceConfigSchema, Type.Any({ description: 'Lambda settings.' })]),
    ),
    elasticsearchConfig: Type.Optional(
      Type.Intersect([
        ElasticsearchDataSourceConfigSchema,
        Type.Any({ description: 'Amazon OpenSearch Service settings.' }),
      ]),
    ),
    openSearchServiceConfig: Type.Optional(
      Type.Intersect([
        OpenSearchServiceDataSourceConfigSchema,
        Type.Any({ description: 'Amazon OpenSearch Service settings.' }),
      ]),
    ),
    httpConfig: Type.Optional(
      Type.Intersect([
        HttpDataSourceConfigSchema,
        Type.Any({ description: 'HTTP endpoint settings.' }),
      ]),
    ),
    relationalDatabaseConfig: Type.Optional(
      Type.Intersect([
        RelationalDatabaseDataSourceConfigSchema,
        Type.Any({ description: 'Relational database settings.' }),
      ]),
    ),
    eventBridgeConfig: Type.Optional(
      Type.Intersect([
        EventBridgeDataSourceConfigSchema,
        Type.Any({ description: 'Amazon EventBridge settings.' }),
      ]),
    ),
  },
  { ref: 'DataSource', description: 'Describes a data source.' },
)

export type DataSource = Static<typeof DataSourceSchema>

export const CreateDataSourceResponseSchema = Type.Object(
  {
    dataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The <code>DataSource</code> object.' }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceResponse' },
)

export type CreateDataSourceResponse = Static<typeof CreateDataSourceResponseSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^.*$',
  minLength: 0,
  maxLength: 255,
})

export type Description = Static<typeof DescriptionSchema>

export const CertificateArnSchema = Type.String({
  ref: 'CertificateArn',
  pattern:
    '^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\\d{12}:(certificate|server-certificate)/[0-9A-Za-z_/-]*$',
  minLength: 20,
  maxLength: 2048,
})

export type CertificateArn = Static<typeof CertificateArnSchema>

export const DomainNameConfigSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The domain name.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the <code>DomainName</code> configuration.' }),
      ]),
    ),
    certificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the certificate. This can be an Certificate Manager (ACM) certificate or an Identity and Access Management (IAM) server certificate.',
        }),
      ]),
    ),
    appsyncDomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The domain name that AppSync provides.' }),
      ]),
    ),
    hostedZoneId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of your Amazon Route 53 hosted zone.' }),
      ]),
    ),
  },
  { ref: 'DomainNameConfig', description: 'Describes a configuration for a custom domain.' },
)

export type DomainNameConfig = Static<typeof DomainNameConfigSchema>

export const CreateDomainNameResponseSchema = Type.Object(
  {
    domainNameConfig: Type.Optional(
      Type.Intersect([
        DomainNameConfigSchema,
        Type.Any({ description: 'The configuration for the <code>DomainName</code>.' }),
      ]),
    ),
  },
  { ref: 'CreateDomainNameResponse' },
)

export type CreateDomainNameResponse = Static<typeof CreateDomainNameResponseSchema>

export const MappingTemplateSchema = Type.String({
  ref: 'MappingTemplate',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 65536,
})

export type MappingTemplate = Static<typeof MappingTemplateSchema>

export const ConflictHandlerTypeSchema = Type.Union(
  [
    Type.Literal('OPTIMISTIC_CONCURRENCY'),
    Type.Literal('LAMBDA'),
    Type.Literal('AUTOMERGE'),
    Type.Literal('NONE'),
  ],
  { ref: 'ConflictHandlerType' },
)

export type ConflictHandlerType = Static<typeof ConflictHandlerTypeSchema>

export const ConflictDetectionTypeSchema = Type.Union(
  [Type.Literal('VERSION'), Type.Literal('NONE')],
  { ref: 'ConflictDetectionType' },
)

export type ConflictDetectionType = Static<typeof ConflictDetectionTypeSchema>

export const LambdaConflictHandlerConfigSchema = Type.Object(
  {
    lambdaConflictHandlerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the Lambda function to use as the Conflict Handler.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaConflictHandlerConfig',
    description:
      'The <code>LambdaConflictHandlerConfig</code> object when configuring <code>LAMBDA</code> as the Conflict Handler.',
  },
)

export type LambdaConflictHandlerConfig = Static<typeof LambdaConflictHandlerConfigSchema>

export const SyncConfigSchema = Type.Object(
  {
    conflictHandler: Type.Optional(
      Type.Intersect([
        ConflictHandlerTypeSchema,
        Type.Any({
          description:
            "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    conflictDetection: Type.Optional(
      Type.Intersect([
        ConflictDetectionTypeSchema,
        Type.Any({
          description:
            '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
        }),
      ]),
    ),
    lambdaConflictHandlerConfig: Type.Optional(
      Type.Intersect([
        LambdaConflictHandlerConfigSchema,
        Type.Any({
          description:
            'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
        }),
      ]),
    ),
  },
  {
    ref: 'SyncConfig',
    description:
      '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
  },
)

export type SyncConfig = Static<typeof SyncConfigSchema>

export const MaxBatchSizeSchema = Type.Integer({ ref: 'MaxBatchSize', minimum: 0, maximum: 2000 })

export type MaxBatchSize = Static<typeof MaxBatchSizeSchema>

export const RuntimeNameSchema = Type.Literal('APPSYNC_JS', { ref: 'RuntimeName' })

export type RuntimeName = Static<typeof RuntimeNameSchema>

export const AppSyncRuntimeSchema = Type.Object(
  {
    name: Type.Intersect([
      RuntimeNameSchema,
      Type.Any({
        description:
          'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
      }),
    ]),
    runtimeVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
      }),
    ]),
  },
  {
    ref: 'AppSyncRuntime',
    description:
      'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
  },
)

export type AppSyncRuntime = Static<typeof AppSyncRuntimeSchema>

export const CodeSchema = Type.String({ ref: 'Code', minLength: 1, maxLength: 32768 })

export type Code = Static<typeof CodeSchema>

export const FunctionConfigurationSchema = Type.Object(
  {
    functionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique ID representing the <code>Function</code> object.' }),
      ]),
    ),
    functionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the <code>Function</code> object.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the <code>Function</code> object.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The <code>Function</code> description.' }),
      ]),
    ),
    dataSourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the <code>DataSource</code>.' }),
      ]),
    ),
    requestMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({
          description:
            'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
        }),
      ]),
    ),
    responseMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({ description: 'The <code>Function</code> response mapping template.' }),
      ]),
    ),
    functionVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the request mapping template. Currently, only the 2018-05-29 version of the template is supported.',
        }),
      ]),
    ),
    syncConfig: Type.Optional(SyncConfigSchema),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum batching size for a resolver.' }),
      ]),
    ),
    runtime: Type.Optional(AppSyncRuntimeSchema),
    code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FunctionConfiguration',
    description:
      'A function is a reusable entity. You can use multiple functions to compose the resolver logic.',
  },
)

export type FunctionConfiguration = Static<typeof FunctionConfigurationSchema>

export const CreateFunctionResponseSchema = Type.Object(
  {
    functionConfiguration: Type.Optional(
      Type.Intersect([
        FunctionConfigurationSchema,
        Type.Any({ description: 'The <code>Function</code> object.' }),
      ]),
    ),
  },
  { ref: 'CreateFunctionResponse' },
)

export type CreateFunctionResponse = Static<typeof CreateFunctionResponseSchema>

export const AuthenticationTypeSchema = Type.Union(
  [
    Type.Literal('API_KEY'),
    Type.Literal('AWS_IAM'),
    Type.Literal('AMAZON_COGNITO_USER_POOLS'),
    Type.Literal('OPENID_CONNECT'),
    Type.Literal('AWS_LAMBDA'),
  ],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const FieldLogLevelSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('ERROR'), Type.Literal('ALL')],
  { ref: 'FieldLogLevel' },
)

export type FieldLogLevel = Static<typeof FieldLogLevelSchema>

export const LogConfigSchema = Type.Object(
  {
    fieldLogLevel: Type.Intersect([
      FieldLogLevelSchema,
      Type.Any({
        description:
          '<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>',
      }),
    ]),
    cloudWatchLogsRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The service role that AppSync assumes to publish to CloudWatch logs in your account.',
      }),
    ]),
    excludeVerboseContent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.',
        }),
      ]),
    ),
  },
  { ref: 'LogConfig', description: 'The Amazon CloudWatch Logs configuration.' },
)

export type LogConfig = Static<typeof LogConfigSchema>

export const DefaultActionSchema = Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
  ref: 'DefaultAction',
})

export type DefaultAction = Static<typeof DefaultActionSchema>

export const UserPoolConfigSchema = Type.Object(
  {
    userPoolId: Type.Intersect([StringSchema, Type.Any({ description: 'The user pool ID.' })]),
    awsRegion: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Web Services Region in which the user pool was created.',
      }),
    ]),
    defaultAction: Type.Intersect([
      DefaultActionSchema,
      Type.Any({
        description:
          "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
      }),
    ]),
    appIdClientRegex: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
        }),
      ]),
    ),
  },
  { ref: 'UserPoolConfig', description: 'Describes an Amazon Cognito user pool configuration.' },
)

export type UserPoolConfig = Static<typeof UserPoolConfigSchema>

export const OpenIDConnectConfigSchema = Type.Object(
  {
    issuer: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.',
      }),
    ]),
    clientId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.',
        }),
      ]),
    ),
    iatTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The number of milliseconds that a token is valid after it's issued to a user.",
        }),
      ]),
    ),
    authTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of milliseconds that a token is valid after being authenticated.',
        }),
      ]),
    ),
  },
  { ref: 'OpenIDConnectConfig', description: 'Describes an OpenID Connect (OIDC) configuration.' },
)

export type OpenIDConnectConfig = Static<typeof OpenIDConnectConfigSchema>

export const MapOfStringToStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'MapOfStringToString',
})

export type MapOfStringToString = Static<typeof MapOfStringToStringSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[\\s\\w+-=\\.:/@]*$',
  maxLength: 256,
  description: 'The value for the tag.',
})

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
  description:
    'A map with keys of <code>TagKey</code> objects and values of <code>TagValue</code> objects.',
})

export type TagMap = Static<typeof TagMapSchema>

export const CognitoUserPoolConfigSchema = Type.Object(
  {
    userPoolId: Type.Intersect([StringSchema, Type.Any({ description: 'The user pool ID.' })]),
    awsRegion: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Web Services Region in which the user pool was created.',
      }),
    ]),
    appIdClientRegex: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
        }),
      ]),
    ),
  },
  {
    ref: 'CognitoUserPoolConfig',
    description: 'Describes an Amazon Cognito user pool configuration.',
  },
)

export type CognitoUserPoolConfig = Static<typeof CognitoUserPoolConfigSchema>

export const TTLSchema = Type.Integer({ ref: 'TTL', minimum: 0, maximum: 3600 })

export type TTL = Static<typeof TTLSchema>

export const LambdaAuthorizerConfigSchema = Type.Object(
  {
    authorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        TTLSchema,
        Type.Any({
          description:
            "The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.",
        }),
      ]),
    ),
    authorizerUri: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name "arn:aws:lambda:us-east-2:111122223333:function:my-function" --statement-id "appsync" --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>',
      }),
    ]),
    identityValidationExpression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A regular expression for validation of tokens before the Lambda function is called.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaAuthorizerConfig',
    description:
      'A <code>LambdaAuthorizerConfig</code> specifies how to authorize AppSync API access when using the <code>AWS_LAMBDA</code> authorizer mode. Be aware that an AppSync API can have only one Lambda authorizer configured at a time.',
  },
)

export type LambdaAuthorizerConfig = Static<typeof LambdaAuthorizerConfigSchema>

export const AdditionalAuthenticationProviderSchema = Type.Object(
  {
    authenticationType: Type.Optional(
      Type.Intersect([
        AuthenticationTypeSchema,
        Type.Any({
          description:
            'The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.',
        }),
      ]),
    ),
    openIDConnectConfig: Type.Optional(
      Type.Intersect([
        OpenIDConnectConfigSchema,
        Type.Any({ description: 'The OIDC configuration.' }),
      ]),
    ),
    userPoolConfig: Type.Optional(
      Type.Intersect([
        CognitoUserPoolConfigSchema,
        Type.Any({ description: 'The Amazon Cognito user pool configuration.' }),
      ]),
    ),
    lambdaAuthorizerConfig: Type.Optional(
      Type.Intersect([
        LambdaAuthorizerConfigSchema,
        Type.Any({ description: 'Configuration for Lambda function authorization.' }),
      ]),
    ),
  },
  {
    ref: 'AdditionalAuthenticationProvider',
    description: 'Describes an additional authentication provider.',
  },
)

export type AdditionalAuthenticationProvider = Static<typeof AdditionalAuthenticationProviderSchema>

export const AdditionalAuthenticationProvidersSchema = Type.Array(
  AdditionalAuthenticationProviderSchema,
  { ref: 'AdditionalAuthenticationProviders' },
)

export type AdditionalAuthenticationProviders = Static<
  typeof AdditionalAuthenticationProvidersSchema
>

export const GraphQLApiVisibilitySchema = Type.Union(
  [Type.Literal('GLOBAL'), Type.Literal('PRIVATE')],
  { ref: 'GraphQLApiVisibility' },
)

export type GraphQLApiVisibility = Static<typeof GraphQLApiVisibilitySchema>

export const GraphQLApiTypeSchema = Type.Union([Type.Literal('GRAPHQL'), Type.Literal('MERGED')], {
  ref: 'GraphQLApiType',
})

export type GraphQLApiType = Static<typeof GraphQLApiTypeSchema>

export const GraphqlApiSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The API name.' })]),
    ),
    apiId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The API ID.' })])),
    authenticationType: Type.Optional(
      Type.Intersect([
        AuthenticationTypeSchema,
        Type.Any({ description: 'The authentication type.' }),
      ]),
    ),
    logConfig: Type.Optional(
      Type.Intersect([
        LogConfigSchema,
        Type.Any({ description: 'The Amazon CloudWatch Logs configuration.' }),
      ]),
    ),
    userPoolConfig: Type.Optional(
      Type.Intersect([
        UserPoolConfigSchema,
        Type.Any({ description: 'The Amazon Cognito user pool configuration.' }),
      ]),
    ),
    openIDConnectConfig: Type.Optional(
      Type.Intersect([
        OpenIDConnectConfigSchema,
        Type.Any({ description: 'The OpenID Connect configuration.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Amazon Resource Name (ARN).' })]),
    ),
    uris: Type.Optional(
      Type.Intersect([MapOfStringToStringSchema, Type.Any({ description: 'The URIs.' })]),
    ),
    tags: Type.Optional(Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags.' })])),
    additionalAuthenticationProviders: Type.Optional(
      Type.Intersect([
        AdditionalAuthenticationProvidersSchema,
        Type.Any({
          description:
            'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
        }),
      ]),
    ),
    xrayEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag indicating whether to use X-Ray tracing for this <code>GraphqlApi</code>.',
        }),
      ]),
    ),
    wafWebAclArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the WAF access control list (ACL) associated with this <code>GraphqlApi</code>, if one exists.',
        }),
      ]),
    ),
    lambdaAuthorizerConfig: Type.Optional(
      Type.Intersect([
        LambdaAuthorizerConfigSchema,
        Type.Any({ description: 'Configuration for Lambda function authorization.' }),
      ]),
    ),
    dns: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({ description: 'The DNS records for the API.' }),
      ]),
    ),
    visibility: Type.Optional(
      Type.Intersect([
        GraphQLApiVisibilitySchema,
        Type.Any({
          description:
            'Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.',
        }),
      ]),
    ),
    apiType: Type.Optional(
      Type.Intersect([
        GraphQLApiTypeSchema,
        Type.Any({
          description:
            'The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).',
        }),
      ]),
    ),
    mergedApiExecutionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
        }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The account owner of the GraphQL API.' }),
      ]),
    ),
    ownerContact: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GraphqlApi', description: 'Describes a GraphQL API.' },
)

export type GraphqlApi = Static<typeof GraphqlApiSchema>

export const CreateGraphqlApiResponseSchema = Type.Object(
  {
    graphqlApi: Type.Optional(
      Type.Intersect([GraphqlApiSchema, Type.Any({ description: 'The <code>GraphqlApi</code>.' })]),
    ),
  },
  { ref: 'CreateGraphqlApiResponse' },
)

export type CreateGraphqlApiResponse = Static<typeof CreateGraphqlApiResponseSchema>

export const ApiLimitExceededExceptionSchema = Type.Any({ ref: 'ApiLimitExceededException' })

export type ApiLimitExceededException = Static<typeof ApiLimitExceededExceptionSchema>

export const ResolverKindSchema = Type.Union([Type.Literal('UNIT'), Type.Literal('PIPELINE')], {
  ref: 'ResolverKind',
})

export type ResolverKind = Static<typeof ResolverKindSchema>

export const FunctionsIdsSchema = Type.Array(StringSchema, { ref: 'FunctionsIds' })

export type FunctionsIds = Static<typeof FunctionsIdsSchema>

export const PipelineConfigSchema = Type.Object(
  {
    functions: Type.Optional(
      Type.Intersect([
        FunctionsIdsSchema,
        Type.Any({ description: 'A list of <code>Function</code> objects.' }),
      ]),
    ),
  },
  {
    ref: 'PipelineConfig',
    description: 'The pipeline configuration for a resolver of kind <code>PIPELINE</code>.',
  },
)

export type PipelineConfig = Static<typeof PipelineConfigSchema>

export const CachingKeysSchema = Type.Array(StringSchema, { ref: 'CachingKeys' })

export type CachingKeys = Static<typeof CachingKeysSchema>

export const CachingConfigSchema = Type.Object(
  {
    ttl: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          '<p>The TTL in seconds for a resolver that has caching activated.</p> <p>Valid values are 1–3,600 seconds.</p>',
      }),
    ]),
    cachingKeys: Type.Optional(
      Type.Intersect([
        CachingKeysSchema,
        Type.Any({
          description:
            '<p>The caching keys for a resolver that has caching activated.</p> <p>Valid values are entries from the <code>$context.arguments</code>, <code>$context.source</code>, and <code>$context.identity</code> maps.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CachingConfig',
    description: 'The caching configuration for a resolver that has caching activated.',
  },
)

export type CachingConfig = Static<typeof CachingConfigSchema>

export const ResolverSchema = Type.Object(
  {
    typeName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The resolver type name.' })]),
    ),
    fieldName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The resolver field name.' })]),
    ),
    dataSourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The resolver data source name.' }),
      ]),
    ),
    resolverArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resolver Amazon Resource Name (ARN).' }),
      ]),
    ),
    requestMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({ description: 'The request mapping template.' }),
      ]),
    ),
    responseMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({ description: 'The response mapping template.' }),
      ]),
    ),
    kind: Type.Optional(
      Type.Intersect([
        ResolverKindSchema,
        Type.Any({
          description:
            '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
        }),
      ]),
    ),
    pipelineConfig: Type.Optional(
      Type.Intersect([
        PipelineConfigSchema,
        Type.Any({ description: 'The <code>PipelineConfig</code>.' }),
      ]),
    ),
    syncConfig: Type.Optional(
      Type.Intersect([
        SyncConfigSchema,
        Type.Any({
          description:
            'The <code>SyncConfig</code> for a resolver attached to a versioned data source.',
        }),
      ]),
    ),
    cachingConfig: Type.Optional(
      Type.Intersect([
        CachingConfigSchema,
        Type.Any({ description: 'The caching configuration for the resolver.' }),
      ]),
    ),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum batching size for a resolver.' }),
      ]),
    ),
    runtime: Type.Optional(AppSyncRuntimeSchema),
    code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Resolver', description: 'Describes a resolver.' },
)

export type Resolver = Static<typeof ResolverSchema>

export const CreateResolverResponseSchema = Type.Object(
  {
    resolver: Type.Optional(
      Type.Intersect([
        ResolverSchema,
        Type.Any({ description: 'The <code>Resolver</code> object.' }),
      ]),
    ),
  },
  { ref: 'CreateResolverResponse' },
)

export type CreateResolverResponse = Static<typeof CreateResolverResponseSchema>

export const TypeDefinitionFormatSchema = Type.Union([Type.Literal('SDL'), Type.Literal('JSON')], {
  ref: 'TypeDefinitionFormat',
})

export type TypeDefinitionFormat = Static<typeof TypeDefinitionFormatSchema>

export const TypeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The type name.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type description.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type Amazon Resource Name (ARN).' }),
      ]),
    ),
    definition: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type definition.' })]),
    ),
    format: Type.Optional(
      Type.Intersect([
        TypeDefinitionFormatSchema,
        Type.Any({ description: 'The type format: SDL or JSON.' }),
      ]),
    ),
  },
  { ref: 'Type', description: 'Describes a type.' },
)

export type TypeType = Static<typeof TypeSchema>

export const CreateTypeResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([TypeSchema, Type.Any({ description: 'The <code>Type</code> object.' })]),
    ),
  },
  { ref: 'CreateTypeResponse' },
)

export type CreateTypeResponse = Static<typeof CreateTypeResponseSchema>

export const DeleteApiCacheResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteApiCacheResponse',
    description: 'Represents the output of a <code>DeleteApiCache</code> operation.',
  },
)

export type DeleteApiCacheResponse = Static<typeof DeleteApiCacheResponseSchema>

export const DeleteApiKeyResponseSchema = Type.Object({}, { ref: 'DeleteApiKeyResponse' })

export type DeleteApiKeyResponse = Static<typeof DeleteApiKeyResponseSchema>

export const DeleteDataSourceResponseSchema = Type.Object({}, { ref: 'DeleteDataSourceResponse' })

export type DeleteDataSourceResponse = Static<typeof DeleteDataSourceResponseSchema>

export const DeleteDomainNameResponseSchema = Type.Object({}, { ref: 'DeleteDomainNameResponse' })

export type DeleteDomainNameResponse = Static<typeof DeleteDomainNameResponseSchema>

export const DeleteFunctionResponseSchema = Type.Object({}, { ref: 'DeleteFunctionResponse' })

export type DeleteFunctionResponse = Static<typeof DeleteFunctionResponseSchema>

export const DeleteGraphqlApiResponseSchema = Type.Object({}, { ref: 'DeleteGraphqlApiResponse' })

export type DeleteGraphqlApiResponse = Static<typeof DeleteGraphqlApiResponseSchema>

export const DeleteResolverResponseSchema = Type.Object({}, { ref: 'DeleteResolverResponse' })

export type DeleteResolverResponse = Static<typeof DeleteResolverResponseSchema>

export const DeleteTypeResponseSchema = Type.Object({}, { ref: 'DeleteTypeResponse' })

export type DeleteTypeResponse = Static<typeof DeleteTypeResponseSchema>

export const DisassociateApiResponseSchema = Type.Object({}, { ref: 'DisassociateApiResponse' })

export type DisassociateApiResponse = Static<typeof DisassociateApiResponseSchema>

export const DisassociateMergedGraphqlApiResponseSchema = Type.Object(
  {
    sourceApiAssociationStatus: Type.Optional(
      Type.Intersect([
        SourceApiAssociationStatusSchema,
        Type.Any({ description: 'The state of the source API association.' }),
      ]),
    ),
  },
  { ref: 'DisassociateMergedGraphqlApiResponse' },
)

export type DisassociateMergedGraphqlApiResponse = Static<
  typeof DisassociateMergedGraphqlApiResponseSchema
>

export const DisassociateSourceGraphqlApiResponseSchema = Type.Object(
  {
    sourceApiAssociationStatus: Type.Optional(
      Type.Intersect([
        SourceApiAssociationStatusSchema,
        Type.Any({ description: 'The state of the source API association.' }),
      ]),
    ),
  },
  { ref: 'DisassociateSourceGraphqlApiResponse' },
)

export type DisassociateSourceGraphqlApiResponse = Static<
  typeof DisassociateSourceGraphqlApiResponseSchema
>

export const EvaluationResultSchema = Type.String({
  ref: 'EvaluationResult',
  pattern: '^[\\s\\S]*$',
  minLength: 0,
  maxLength: 65536,
})

export type EvaluationResult = Static<typeof EvaluationResultSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const CodeErrorLineSchema = Type.Integer({ ref: 'CodeErrorLine' })

export type CodeErrorLine = Static<typeof CodeErrorLineSchema>

export const CodeErrorColumnSchema = Type.Integer({ ref: 'CodeErrorColumn' })

export type CodeErrorColumn = Static<typeof CodeErrorColumnSchema>

export const CodeErrorSpanSchema = Type.Integer({ ref: 'CodeErrorSpan' })

export type CodeErrorSpan = Static<typeof CodeErrorSpanSchema>

export const CodeErrorLocationSchema = Type.Object(
  {
    line: Type.Optional(
      Type.Intersect([
        CodeErrorLineSchema,
        Type.Any({
          description: 'The line number in the code. Defaults to <code>0</code> if unknown.',
        }),
      ]),
    ),
    column: Type.Optional(
      Type.Intersect([
        CodeErrorColumnSchema,
        Type.Any({
          description: 'The column number in the code. Defaults to <code>0</code> if unknown.',
        }),
      ]),
    ),
    span: Type.Optional(
      Type.Intersect([
        CodeErrorSpanSchema,
        Type.Any({
          description: 'The span/length of the error. Defaults to <code>-1</code> if unknown.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeErrorLocation',
    description: 'Describes the location of the error in a code sample.',
  },
)

export type CodeErrorLocation = Static<typeof CodeErrorLocationSchema>

export const CodeErrorSchema = Type.Object(
  {
    errorType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of code error. </p> <p>Examples include, but aren't limited to: <code>LINT_ERROR</code>, <code>PARSER_ERROR</code>.</p>",
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A user presentable error.</p> <p>Examples include, but aren't limited to: <code>Parsing error: Unterminated string literal</code>.</p>",
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        CodeErrorLocationSchema,
        Type.Any({ description: 'The line, column, and span location of the error in the code.' }),
      ]),
    ),
  },
  { ref: 'CodeError', description: 'Describes an AppSync error.' },
)

export type CodeError = Static<typeof CodeErrorSchema>

export const CodeErrorsSchema = Type.Array(CodeErrorSchema, { ref: 'CodeErrors' })

export type CodeErrors = Static<typeof CodeErrorsSchema>

export const EvaluateCodeErrorDetailSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([ErrorMessageSchema, Type.Any({ description: 'The error payload.' })]),
    ),
    codeErrors: Type.Optional(
      Type.Intersect([
        CodeErrorsSchema,
        Type.Any({ description: 'Contains the list of <code>CodeError</code> objects.' }),
      ]),
    ),
  },
  {
    ref: 'EvaluateCodeErrorDetail',
    description: 'Contains the list of errors from a code evaluation response.',
  },
)

export type EvaluateCodeErrorDetail = Static<typeof EvaluateCodeErrorDetailSchema>

export const LogsSchema = Type.Array(StringSchema, { ref: 'Logs' })

export type Logs = Static<typeof LogsSchema>

export const EvaluateCodeResponseSchema = Type.Object(
  {
    evaluationResult: Type.Optional(
      Type.Intersect([
        EvaluationResultSchema,
        Type.Any({ description: 'The result of the evaluation operation.' }),
      ]),
    ),
    error: Type.Optional(
      Type.Intersect([
        EvaluateCodeErrorDetailSchema,
        Type.Any({ description: 'Contains the payload of the response error.' }),
      ]),
    ),
    logs: Type.Optional(
      Type.Intersect([
        LogsSchema,
        Type.Any({
          description:
            'A list of logs that were generated by calls to <code>util.log.info</code> and <code>util.log.error</code> in the evaluated code.',
        }),
      ]),
    ),
  },
  { ref: 'EvaluateCodeResponse' },
)

export type EvaluateCodeResponse = Static<typeof EvaluateCodeResponseSchema>

export const ErrorDetailSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([ErrorMessageSchema, Type.Any({ description: 'The error payload.' })]),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Contains the list of errors generated. When using JavaScript, this will apply to the request or response function evaluation.',
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const EvaluateMappingTemplateResponseSchema = Type.Object(
  {
    evaluationResult: Type.Optional(
      Type.Intersect([
        EvaluationResultSchema,
        Type.Any({
          description: 'The mapping template; this can be a request or response template.',
        }),
      ]),
    ),
    error: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({ description: 'The <code>ErrorDetail</code> object.' }),
      ]),
    ),
    logs: Type.Optional(
      Type.Intersect([
        LogsSchema,
        Type.Any({
          description:
            'A list of logs that were generated by calls to <code>util.log.info</code> and <code>util.log.error</code> in the evaluated code.',
        }),
      ]),
    ),
  },
  { ref: 'EvaluateMappingTemplateResponse' },
)

export type EvaluateMappingTemplateResponse = Static<typeof EvaluateMappingTemplateResponseSchema>

export const FlushApiCacheResponseSchema = Type.Object(
  {},
  {
    ref: 'FlushApiCacheResponse',
    description: 'Represents the output of a <code>FlushApiCache</code> operation.',
  },
)

export type FlushApiCacheResponse = Static<typeof FlushApiCacheResponseSchema>

export const GetApiAssociationResponseSchema = Type.Object(
  {
    apiAssociation: Type.Optional(
      Type.Intersect([
        ApiAssociationSchema,
        Type.Any({ description: 'The <code>ApiAssociation</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetApiAssociationResponse' },
)

export type GetApiAssociationResponse = Static<typeof GetApiAssociationResponseSchema>

export const GetApiCacheResponseSchema = Type.Object(
  {
    apiCache: Type.Optional(
      Type.Intersect([
        ApiCacheSchema,
        Type.Any({ description: 'The <code>ApiCache</code> object.' }),
      ]),
    ),
  },
  {
    ref: 'GetApiCacheResponse',
    description: 'Represents the output of a <code>GetApiCache</code> operation.',
  },
)

export type GetApiCacheResponse = Static<typeof GetApiCacheResponseSchema>

export const GetDataSourceResponseSchema = Type.Object(
  {
    dataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The <code>DataSource</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetDataSourceResponse' },
)

export type GetDataSourceResponse = Static<typeof GetDataSourceResponseSchema>

export const GetDomainNameResponseSchema = Type.Object(
  {
    domainNameConfig: Type.Optional(
      Type.Intersect([
        DomainNameConfigSchema,
        Type.Any({ description: 'The configuration for the <code>DomainName</code>.' }),
      ]),
    ),
  },
  { ref: 'GetDomainNameResponse' },
)

export type GetDomainNameResponse = Static<typeof GetDomainNameResponseSchema>

export const GetFunctionResponseSchema = Type.Object(
  {
    functionConfiguration: Type.Optional(
      Type.Intersect([
        FunctionConfigurationSchema,
        Type.Any({ description: 'The <code>Function</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetFunctionResponse' },
)

export type GetFunctionResponse = Static<typeof GetFunctionResponseSchema>

export const GetGraphqlApiResponseSchema = Type.Object(
  {
    graphqlApi: Type.Optional(
      Type.Intersect([
        GraphqlApiSchema,
        Type.Any({ description: 'The <code>GraphqlApi</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetGraphqlApiResponse' },
)

export type GetGraphqlApiResponse = Static<typeof GetGraphqlApiResponseSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const GetIntrospectionSchemaResponseSchema = Type.Object(
  {
    schema: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            '<p>The schema, in GraphQL Schema Definition Language (SDL) format.</p> <p>For more information, see the <a href="http://graphql.org/learn/schema/">GraphQL SDL documentation</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetIntrospectionSchemaResponse' },
)

export type GetIntrospectionSchemaResponse = Static<typeof GetIntrospectionSchemaResponseSchema>

export const GraphQLSchemaExceptionSchema = Type.Any({ ref: 'GraphQLSchemaException' })

export type GraphQLSchemaException = Static<typeof GraphQLSchemaExceptionSchema>

export const GetResolverResponseSchema = Type.Object(
  {
    resolver: Type.Optional(
      Type.Intersect([
        ResolverSchema,
        Type.Any({ description: 'The <code>Resolver</code> object.' }),
      ]),
    ),
  },
  { ref: 'GetResolverResponse' },
)

export type GetResolverResponse = Static<typeof GetResolverResponseSchema>

export const SchemaStatusSchema = Type.Union(
  [
    Type.Literal('PROCESSING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCESS'),
    Type.Literal('NOT_APPLICABLE'),
  ],
  { ref: 'SchemaStatus' },
)

export type SchemaStatus = Static<typeof SchemaStatusSchema>

export const GetSchemaCreationStatusResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        SchemaStatusSchema,
        Type.Any({
          description:
            'The current state of the schema (PROCESSING, FAILED, SUCCESS, or NOT_APPLICABLE). When the schema is in the ACTIVE state, you can add data.',
        }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Detailed information about the status of the schema creation operation.',
        }),
      ]),
    ),
  },
  { ref: 'GetSchemaCreationStatusResponse' },
)

export type GetSchemaCreationStatusResponse = Static<typeof GetSchemaCreationStatusResponseSchema>

export const GetSourceApiAssociationResponseSchema = Type.Object(
  {
    sourceApiAssociation: Type.Optional(
      Type.Intersect([
        SourceApiAssociationSchema,
        Type.Any({ description: 'The <code>SourceApiAssociation</code> object data.' }),
      ]),
    ),
  },
  { ref: 'GetSourceApiAssociationResponse' },
)

export type GetSourceApiAssociationResponse = Static<typeof GetSourceApiAssociationResponseSchema>

export const GetTypeResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([TypeSchema, Type.Any({ description: 'The <code>Type</code> object.' })]),
    ),
  },
  { ref: 'GetTypeResponse' },
)

export type GetTypeResponse = Static<typeof GetTypeResponseSchema>

export const ApiKeysSchema = Type.Array(ApiKeySchema, { ref: 'ApiKeys' })

export type ApiKeys = Static<typeof ApiKeysSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '[\\\\S]+',
  minLength: 1,
  maxLength: 65536,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListApiKeysResponseSchema = Type.Object(
  {
    apiKeys: Type.Optional(
      Type.Intersect([
        ApiKeysSchema,
        Type.Any({ description: 'The <code>ApiKey</code> objects.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListApiKeysResponse' },
)

export type ListApiKeysResponse = Static<typeof ListApiKeysResponseSchema>

export const DataSourcesSchema = Type.Array(DataSourceSchema, { ref: 'DataSources' })

export type DataSources = Static<typeof DataSourcesSchema>

export const ListDataSourcesResponseSchema = Type.Object(
  {
    dataSources: Type.Optional(
      Type.Intersect([
        DataSourcesSchema,
        Type.Any({ description: 'The <code>DataSource</code> objects.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataSourcesResponse' },
)

export type ListDataSourcesResponse = Static<typeof ListDataSourcesResponseSchema>

export const DomainNameConfigsSchema = Type.Array(DomainNameConfigSchema, {
  ref: 'DomainNameConfigs',
})

export type DomainNameConfigs = Static<typeof DomainNameConfigsSchema>

export const ListDomainNamesResponseSchema = Type.Object(
  {
    domainNameConfigs: Type.Optional(
      Type.Intersect([
        DomainNameConfigsSchema,
        Type.Any({ description: 'Lists configurations for multiple domain names.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainNamesResponse' },
)

export type ListDomainNamesResponse = Static<typeof ListDomainNamesResponseSchema>

export const FunctionsSchema = Type.Array(FunctionConfigurationSchema, { ref: 'Functions' })

export type Functions = Static<typeof FunctionsSchema>

export const ListFunctionsResponseSchema = Type.Object(
  {
    functions: Type.Optional(
      Type.Intersect([
        FunctionsSchema,
        Type.Any({ description: 'A list of <code>Function</code> objects.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListFunctionsResponse' },
)

export type ListFunctionsResponse = Static<typeof ListFunctionsResponseSchema>

export const GraphqlApisSchema = Type.Array(GraphqlApiSchema, { ref: 'GraphqlApis' })

export type GraphqlApis = Static<typeof GraphqlApisSchema>

export const ListGraphqlApisResponseSchema = Type.Object(
  {
    graphqlApis: Type.Optional(
      Type.Intersect([
        GraphqlApisSchema,
        Type.Any({ description: 'The <code>GraphqlApi</code> objects.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListGraphqlApisResponse' },
)

export type ListGraphqlApisResponse = Static<typeof ListGraphqlApisResponseSchema>

export const ResolversSchema = Type.Array(ResolverSchema, { ref: 'Resolvers' })

export type Resolvers = Static<typeof ResolversSchema>

export const ListResolversResponseSchema = Type.Object(
  {
    resolvers: Type.Optional(
      Type.Intersect([
        ResolversSchema,
        Type.Any({ description: 'The <code>Resolver</code> objects.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolversResponse' },
)

export type ListResolversResponse = Static<typeof ListResolversResponseSchema>

export const ListResolversByFunctionResponseSchema = Type.Object(
  {
    resolvers: Type.Optional(
      Type.Intersect([ResolversSchema, Type.Any({ description: 'The list of resolvers.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that you can use to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListResolversByFunctionResponse' },
)

export type ListResolversByFunctionResponse = Static<typeof ListResolversByFunctionResponseSchema>

export const SourceApiAssociationSummarySchema = Type.Object(
  {
    associationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID generated by the AppSync service for the source API association.',
        }),
      ]),
    ),
    associationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the source API association.' }),
      ]),
    ),
    sourceApiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the AppSync source API.' }),
      ]),
    ),
    sourceApiArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the AppSync Source API.' }),
      ]),
    ),
    mergedApiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the AppSync Merged API.' }),
      ]),
    ),
    mergedApiArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the AppSync Merged API.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description field.' })]),
    ),
  },
  {
    ref: 'SourceApiAssociationSummary',
    description: 'Describes the ARNs and IDs of associations, Merged APIs, and source APIs.',
  },
)

export type SourceApiAssociationSummary = Static<typeof SourceApiAssociationSummarySchema>

export const SourceApiAssociationSummaryListSchema = Type.Array(SourceApiAssociationSummarySchema, {
  ref: 'SourceApiAssociationSummaryList',
})

export type SourceApiAssociationSummaryList = Static<typeof SourceApiAssociationSummaryListSchema>

export const ListSourceApiAssociationsResponseSchema = Type.Object(
  {
    sourceApiAssociationSummaries: Type.Optional(
      Type.Intersect([
        SourceApiAssociationSummaryListSchema,
        Type.Any({ description: 'The <code>SourceApiAssociationSummary</code> object data.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListSourceApiAssociationsResponse' },
)

export type ListSourceApiAssociationsResponse = Static<
  typeof ListSourceApiAssociationsResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'A <code>TagMap</code> object.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TypeListSchema = Type.Array(TypeSchema, { ref: 'TypeList' })

export type TypeList = Static<typeof TypeListSchema>

export const ListTypesResponseSchema = Type.Object(
  {
    types: Type.Optional(
      Type.Intersect([TypeListSchema, Type.Any({ description: 'The <code>Type</code> objects.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListTypesResponse' },
)

export type ListTypesResponse = Static<typeof ListTypesResponseSchema>

export const ListTypesByAssociationResponseSchema = Type.Object(
  {
    types: Type.Optional(
      Type.Intersect([TypeListSchema, Type.Any({ description: 'The <code>Type</code> objects.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListTypesByAssociationResponse' },
)

export type ListTypesByAssociationResponse = Static<typeof ListTypesByAssociationResponseSchema>

export const StartSchemaCreationResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        SchemaStatusSchema,
        Type.Any({
          description:
            'The current state of the schema (PROCESSING, FAILED, SUCCESS, or NOT_APPLICABLE). When the schema is in the ACTIVE state, you can add data.',
        }),
      ]),
    ),
  },
  { ref: 'StartSchemaCreationResponse' },
)

export type StartSchemaCreationResponse = Static<typeof StartSchemaCreationResponseSchema>

export const StartSchemaMergeResponseSchema = Type.Object(
  {
    sourceApiAssociationStatus: Type.Optional(
      Type.Intersect([
        SourceApiAssociationStatusSchema,
        Type.Any({ description: 'The state of the source API association.' }),
      ]),
    ),
  },
  { ref: 'StartSchemaMergeResponse' },
)

export type StartSchemaMergeResponse = Static<typeof StartSchemaMergeResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[ a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
  description: 'The key for the tag.',
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateApiCacheResponseSchema = Type.Object(
  {
    apiCache: Type.Optional(
      Type.Intersect([
        ApiCacheSchema,
        Type.Any({ description: 'The <code>ApiCache</code> object.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateApiCacheResponse',
    description: 'Represents the output of a <code>UpdateApiCache</code> operation.',
  },
)

export type UpdateApiCacheResponse = Static<typeof UpdateApiCacheResponseSchema>

export const UpdateApiKeyResponseSchema = Type.Object(
  {
    apiKey: Type.Optional(
      Type.Intersect([ApiKeySchema, Type.Any({ description: 'The API key.' })]),
    ),
  },
  { ref: 'UpdateApiKeyResponse' },
)

export type UpdateApiKeyResponse = Static<typeof UpdateApiKeyResponseSchema>

export const UpdateDataSourceResponseSchema = Type.Object(
  {
    dataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The updated <code>DataSource</code> object.' }),
      ]),
    ),
  },
  { ref: 'UpdateDataSourceResponse' },
)

export type UpdateDataSourceResponse = Static<typeof UpdateDataSourceResponseSchema>

export const UpdateDomainNameResponseSchema = Type.Object(
  {
    domainNameConfig: Type.Optional(
      Type.Intersect([
        DomainNameConfigSchema,
        Type.Any({ description: 'The configuration for the <code>DomainName</code>.' }),
      ]),
    ),
  },
  { ref: 'UpdateDomainNameResponse' },
)

export type UpdateDomainNameResponse = Static<typeof UpdateDomainNameResponseSchema>

export const UpdateFunctionResponseSchema = Type.Object(
  {
    functionConfiguration: Type.Optional(
      Type.Intersect([
        FunctionConfigurationSchema,
        Type.Any({ description: 'The <code>Function</code> object.' }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionResponse' },
)

export type UpdateFunctionResponse = Static<typeof UpdateFunctionResponseSchema>

export const UpdateGraphqlApiResponseSchema = Type.Object(
  {
    graphqlApi: Type.Optional(
      Type.Intersect([
        GraphqlApiSchema,
        Type.Any({ description: 'The updated <code>GraphqlApi</code> object.' }),
      ]),
    ),
  },
  { ref: 'UpdateGraphqlApiResponse' },
)

export type UpdateGraphqlApiResponse = Static<typeof UpdateGraphqlApiResponseSchema>

export const UpdateResolverResponseSchema = Type.Object(
  {
    resolver: Type.Optional(
      Type.Intersect([
        ResolverSchema,
        Type.Any({ description: 'The updated <code>Resolver</code> object.' }),
      ]),
    ),
  },
  { ref: 'UpdateResolverResponse' },
)

export type UpdateResolverResponse = Static<typeof UpdateResolverResponseSchema>

export const UpdateSourceApiAssociationResponseSchema = Type.Object(
  {
    sourceApiAssociation: Type.Optional(
      Type.Intersect([
        SourceApiAssociationSchema,
        Type.Any({ description: 'The <code>SourceApiAssociation</code> object data.' }),
      ]),
    ),
  },
  { ref: 'UpdateSourceApiAssociationResponse' },
)

export type UpdateSourceApiAssociationResponse = Static<
  typeof UpdateSourceApiAssociationResponseSchema
>

export const UpdateTypeResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({ description: 'The updated <code>Type</code> object.' }),
      ]),
    ),
  },
  { ref: 'UpdateTypeResponse' },
)

export type UpdateTypeResponse = Static<typeof UpdateTypeResponseSchema>

export const AssociateApiRequestSchema = Type.Object(
  {
    apiId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The API ID. Private APIs can not be associated with custom domains.',
      }),
    ]),
  },
  { ref: 'AssociateApiRequest' },
)

export type AssociateApiRequest = Static<typeof AssociateApiRequestSchema>

export const AssociateMergedGraphqlApiRequestSchema = Type.Object(
  {
    mergedApiIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the AppSync Merged API. This is generated by the AppSync service. In most cases, Merged APIs (especially in your account) only require the API ID value or ARN of the merged API. However, Merged APIs in other accounts (cross-account use cases) strictly require the full resource ARN of the merged API.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description field.' })]),
    ),
    sourceApiAssociationConfig: Type.Optional(
      Type.Intersect([
        SourceApiAssociationConfigSchema,
        Type.Any({ description: 'The <code>SourceApiAssociationConfig</code> object data.' }),
      ]),
    ),
  },
  { ref: 'AssociateMergedGraphqlApiRequest' },
)

export type AssociateMergedGraphqlApiRequest = Static<typeof AssociateMergedGraphqlApiRequestSchema>

export const AssociateSourceGraphqlApiRequestSchema = Type.Object(
  {
    sourceApiIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the AppSync Source API. This is generated by the AppSync service. In most cases, source APIs (especially in your account) only require the API ID value or ARN of the source API. However, source APIs from other accounts (cross-account use cases) strictly require the full resource ARN of the source API.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description field.' })]),
    ),
    sourceApiAssociationConfig: Type.Optional(
      Type.Intersect([
        SourceApiAssociationConfigSchema,
        Type.Any({ description: 'The <code>SourceApiAssociationConfig</code> object data.' }),
      ]),
    ),
  },
  { ref: 'AssociateSourceGraphqlApiRequest' },
)

export type AssociateSourceGraphqlApiRequest = Static<typeof AssociateSourceGraphqlApiRequestSchema>

export const BooleanValueSchema = Type.Boolean({ ref: 'BooleanValue' })

export type BooleanValue = Static<typeof BooleanValueSchema>

export const ContextSchema = Type.String({
  ref: 'Context',
  pattern: '^[\\s\\S]*$',
  minLength: 2,
  maxLength: 28000,
})

export type Context = Static<typeof ContextSchema>

export const CreateApiCacheRequestSchema = Type.Object(
  {
    ttl: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
      }),
    ]),
    transitEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Transit encryption flag when connecting to cache. You cannot update this setting after creation.',
        }),
      ]),
    ),
    atRestEncryptionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'At-rest encryption flag for cache. You cannot update this setting after creation.',
        }),
      ]),
    ),
    apiCachingBehavior: Type.Intersect([
      ApiCachingBehaviorSchema,
      Type.Any({
        description:
          '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
      }),
    ]),
    type: Type.Intersect([
      ApiCacheTypeSchema,
      Type.Any({
        description:
          '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'CreateApiCacheRequest',
    description: 'Represents the input of a <code>CreateApiCache</code> operation.',
  },
)

export type CreateApiCacheRequest = Static<typeof CreateApiCacheRequestSchema>

export const CreateApiKeyRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the purpose of the API key.' }),
      ]),
    ),
    expires: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'From the creation time, the time after which the API key expires. The date is represented as seconds since the epoch, rounded down to the nearest hour. The default value for this parameter is 7 days from creation time. For more information, see .',
        }),
      ]),
    ),
  },
  { ref: 'CreateApiKeyRequest' },
)

export type CreateApiKeyRequest = Static<typeof CreateApiKeyRequestSchema>

export const CreateDataSourceRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'A user-supplied name for the <code>DataSource</code>.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the <code>DataSource</code>.' }),
      ]),
    ),
    type: Type.Intersect([
      DataSourceTypeSchema,
      Type.Any({ description: 'The type of the <code>DataSource</code>.' }),
    ]),
    serviceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Identity and Access Management (IAM) service role Amazon Resource Name (ARN) for the data source. The system assumes this role when accessing the data source.',
        }),
      ]),
    ),
    dynamodbConfig: Type.Optional(
      Type.Intersect([
        DynamodbDataSourceConfigSchema,
        Type.Any({ description: 'Amazon DynamoDB settings.' }),
      ]),
    ),
    lambdaConfig: Type.Optional(
      Type.Intersect([LambdaDataSourceConfigSchema, Type.Any({ description: 'Lambda settings.' })]),
    ),
    elasticsearchConfig: Type.Optional(
      Type.Intersect([
        ElasticsearchDataSourceConfigSchema,
        Type.Any({
          description:
            '<p>Amazon OpenSearch Service settings.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>CreateDataSourceRequest$openSearchServiceConfig</a> to create an OpenSearch data source.</p>',
        }),
      ]),
    ),
    openSearchServiceConfig: Type.Optional(
      Type.Intersect([
        OpenSearchServiceDataSourceConfigSchema,
        Type.Any({ description: 'Amazon OpenSearch Service settings.' }),
      ]),
    ),
    httpConfig: Type.Optional(
      Type.Intersect([
        HttpDataSourceConfigSchema,
        Type.Any({ description: 'HTTP endpoint settings.' }),
      ]),
    ),
    relationalDatabaseConfig: Type.Optional(
      Type.Intersect([
        RelationalDatabaseDataSourceConfigSchema,
        Type.Any({ description: 'Relational database settings.' }),
      ]),
    ),
    eventBridgeConfig: Type.Optional(
      Type.Intersect([
        EventBridgeDataSourceConfigSchema,
        Type.Any({ description: 'Amazon EventBridge settings.' }),
      ]),
    ),
  },
  { ref: 'CreateDataSourceRequest' },
)

export type CreateDataSourceRequest = Static<typeof CreateDataSourceRequestSchema>

export const CreateDomainNameRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([DomainNameSchema, Type.Any({ description: 'The domain name.' })]),
    certificateArn: Type.Intersect([
      CertificateArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the certificate. This can be an Certificate Manager (ACM) certificate or an Identity and Access Management (IAM) server certificate.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the <code>DomainName</code>.' }),
      ]),
    ),
  },
  { ref: 'CreateDomainNameRequest' },
)

export type CreateDomainNameRequest = Static<typeof CreateDomainNameRequestSchema>

export const CreateFunctionRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The <code>Function</code> name. The function name does not have to be unique.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The <code>Function</code> description.' }),
      ]),
    ),
    dataSourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The <code>Function</code> <code>DataSource</code> name.' }),
    ]),
    requestMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({
          description:
            'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
        }),
      ]),
    ),
    responseMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({ description: 'The <code>Function</code> response mapping template.' }),
      ]),
    ),
    functionVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
        }),
      ]),
    ),
    syncConfig: Type.Optional(SyncConfigSchema),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum batching size for a resolver.' }),
      ]),
    ),
    runtime: Type.Optional(AppSyncRuntimeSchema),
    code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFunctionRequest' },
)

export type CreateFunctionRequest = Static<typeof CreateFunctionRequestSchema>

export const CreateGraphqlApiRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A user-supplied name for the <code>GraphqlApi</code>.' }),
    ]),
    logConfig: Type.Optional(
      Type.Intersect([
        LogConfigSchema,
        Type.Any({ description: 'The Amazon CloudWatch Logs configuration.' }),
      ]),
    ),
    authenticationType: Type.Intersect([
      AuthenticationTypeSchema,
      Type.Any({
        description:
          'The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.',
      }),
    ]),
    userPoolConfig: Type.Optional(
      Type.Intersect([
        UserPoolConfigSchema,
        Type.Any({ description: 'The Amazon Cognito user pool configuration.' }),
      ]),
    ),
    openIDConnectConfig: Type.Optional(
      Type.Intersect([
        OpenIDConnectConfigSchema,
        Type.Any({ description: 'The OIDC configuration.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'A <code>TagMap</code> object.' })]),
    ),
    additionalAuthenticationProviders: Type.Optional(
      Type.Intersect([
        AdditionalAuthenticationProvidersSchema,
        Type.Any({
          description:
            'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
        }),
      ]),
    ),
    xrayEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
        }),
      ]),
    ),
    lambdaAuthorizerConfig: Type.Optional(
      Type.Intersect([
        LambdaAuthorizerConfigSchema,
        Type.Any({ description: 'Configuration for Lambda function authorization.' }),
      ]),
    ),
    visibility: Type.Optional(
      Type.Intersect([
        GraphQLApiVisibilitySchema,
        Type.Any({
          description:
            'Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.',
        }),
      ]),
    ),
    apiType: Type.Optional(
      Type.Intersect([
        GraphQLApiTypeSchema,
        Type.Any({
          description:
            'The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).',
        }),
      ]),
    ),
    mergedApiExecutionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
        }),
      ]),
    ),
    ownerContact: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateGraphqlApiRequest' },
)

export type CreateGraphqlApiRequest = Static<typeof CreateGraphqlApiRequestSchema>

export const CreateResolverRequestSchema = Type.Object(
  {
    fieldName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the field to attach the resolver to.' }),
    ]),
    dataSourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the data source for which the resolver is being created.',
        }),
      ]),
    ),
    requestMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({
          description:
            '<p>The mapping template to use for requests.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
        }),
      ]),
    ),
    responseMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({
          description: 'The mapping template to use for responses from the data source.',
        }),
      ]),
    ),
    kind: Type.Optional(
      Type.Intersect([
        ResolverKindSchema,
        Type.Any({
          description:
            '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
        }),
      ]),
    ),
    pipelineConfig: Type.Optional(
      Type.Intersect([
        PipelineConfigSchema,
        Type.Any({ description: 'The <code>PipelineConfig</code>.' }),
      ]),
    ),
    syncConfig: Type.Optional(
      Type.Intersect([
        SyncConfigSchema,
        Type.Any({
          description:
            'The <code>SyncConfig</code> for a resolver attached to a versioned data source.',
        }),
      ]),
    ),
    cachingConfig: Type.Optional(
      Type.Intersect([
        CachingConfigSchema,
        Type.Any({ description: 'The caching configuration for the resolver.' }),
      ]),
    ),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum batching size for a resolver.' }),
      ]),
    ),
    runtime: Type.Optional(AppSyncRuntimeSchema),
    code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResolverRequest' },
)

export type CreateResolverRequest = Static<typeof CreateResolverRequestSchema>

export const CreateTypeRequestSchema = Type.Object(
  {
    definition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The type definition, in GraphQL Schema Definition Language (SDL) format.</p> <p>For more information, see the <a href="http://graphql.org/learn/schema/">GraphQL SDL documentation</a>.</p>',
      }),
    ]),
    format: Type.Intersect([
      TypeDefinitionFormatSchema,
      Type.Any({ description: 'The type format: SDL or JSON.' }),
    ]),
  },
  { ref: 'CreateTypeRequest' },
)

export type CreateTypeRequest = Static<typeof CreateTypeRequestSchema>

export const DeleteApiCacheRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteApiCacheRequest',
    description: 'Represents the input of a <code>DeleteApiCache</code> operation.',
  },
)

export type DeleteApiCacheRequest = Static<typeof DeleteApiCacheRequestSchema>

export const DeleteApiKeyRequestSchema = Type.Object({}, { ref: 'DeleteApiKeyRequest' })

export type DeleteApiKeyRequest = Static<typeof DeleteApiKeyRequestSchema>

export const DeleteDataSourceRequestSchema = Type.Object({}, { ref: 'DeleteDataSourceRequest' })

export type DeleteDataSourceRequest = Static<typeof DeleteDataSourceRequestSchema>

export const DeleteDomainNameRequestSchema = Type.Object({}, { ref: 'DeleteDomainNameRequest' })

export type DeleteDomainNameRequest = Static<typeof DeleteDomainNameRequestSchema>

export const DeleteFunctionRequestSchema = Type.Object({}, { ref: 'DeleteFunctionRequest' })

export type DeleteFunctionRequest = Static<typeof DeleteFunctionRequestSchema>

export const DeleteGraphqlApiRequestSchema = Type.Object({}, { ref: 'DeleteGraphqlApiRequest' })

export type DeleteGraphqlApiRequest = Static<typeof DeleteGraphqlApiRequestSchema>

export const DeleteResolverRequestSchema = Type.Object({}, { ref: 'DeleteResolverRequest' })

export type DeleteResolverRequest = Static<typeof DeleteResolverRequestSchema>

export const DeleteTypeRequestSchema = Type.Object({}, { ref: 'DeleteTypeRequest' })

export type DeleteTypeRequest = Static<typeof DeleteTypeRequestSchema>

export const DisassociateApiRequestSchema = Type.Object({}, { ref: 'DisassociateApiRequest' })

export type DisassociateApiRequest = Static<typeof DisassociateApiRequestSchema>

export const DisassociateMergedGraphqlApiRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateMergedGraphqlApiRequest' },
)

export type DisassociateMergedGraphqlApiRequest = Static<
  typeof DisassociateMergedGraphqlApiRequestSchema
>

export const DisassociateSourceGraphqlApiRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateSourceGraphqlApiRequest' },
)

export type DisassociateSourceGraphqlApiRequest = Static<
  typeof DisassociateSourceGraphqlApiRequestSchema
>

export const EvaluateCodeRequestSchema = Type.Object(
  {
    runtime: Type.Intersect([
      AppSyncRuntimeSchema,
      Type.Any({
        description:
          'The runtime to be used when evaluating the code. Currently, only the <code>APPSYNC_JS</code> runtime is supported.',
      }),
    ]),
    code: Type.Intersect([
      CodeSchema,
      Type.Any({
        description:
          'The code definition to be evaluated. Note that <code>code</code> and <code>runtime</code> are both required for this action. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
      }),
    ]),
    context: Type.Intersect([
      ContextSchema,
      Type.Any({
        description:
          'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
      }),
    ]),
    function: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The function within the code to be evaluated. If provided, the valid values are <code>request</code> and <code>response</code>.',
        }),
      ]),
    ),
  },
  { ref: 'EvaluateCodeRequest' },
)

export type EvaluateCodeRequest = Static<typeof EvaluateCodeRequestSchema>

export const TemplateSchema = Type.String({
  ref: 'Template',
  pattern: '^[\\s\\S]*$',
  minLength: 2,
  maxLength: 65536,
})

export type Template = Static<typeof TemplateSchema>

export const EvaluateMappingTemplateRequestSchema = Type.Object(
  {
    template: Type.Intersect([
      TemplateSchema,
      Type.Any({
        description:
          'The mapping template; this can be a request or response template. A <code>template</code> is required for this action.',
      }),
    ]),
    context: Type.Intersect([
      ContextSchema,
      Type.Any({
        description:
          'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
      }),
    ]),
  },
  { ref: 'EvaluateMappingTemplateRequest' },
)

export type EvaluateMappingTemplateRequest = Static<typeof EvaluateMappingTemplateRequestSchema>

export const FlushApiCacheRequestSchema = Type.Object(
  {},
  {
    ref: 'FlushApiCacheRequest',
    description: 'Represents the input of a <code>FlushApiCache</code> operation.',
  },
)

export type FlushApiCacheRequest = Static<typeof FlushApiCacheRequestSchema>

export const GetApiAssociationRequestSchema = Type.Object({}, { ref: 'GetApiAssociationRequest' })

export type GetApiAssociationRequest = Static<typeof GetApiAssociationRequestSchema>

export const GetApiCacheRequestSchema = Type.Object(
  {},
  {
    ref: 'GetApiCacheRequest',
    description: 'Represents the input of a <code>GetApiCache</code> operation.',
  },
)

export type GetApiCacheRequest = Static<typeof GetApiCacheRequestSchema>

export const GetDataSourceRequestSchema = Type.Object({}, { ref: 'GetDataSourceRequest' })

export type GetDataSourceRequest = Static<typeof GetDataSourceRequestSchema>

export const GetDomainNameRequestSchema = Type.Object({}, { ref: 'GetDomainNameRequest' })

export type GetDomainNameRequest = Static<typeof GetDomainNameRequestSchema>

export const GetFunctionRequestSchema = Type.Object({}, { ref: 'GetFunctionRequest' })

export type GetFunctionRequest = Static<typeof GetFunctionRequestSchema>

export const GetGraphqlApiRequestSchema = Type.Object({}, { ref: 'GetGraphqlApiRequest' })

export type GetGraphqlApiRequest = Static<typeof GetGraphqlApiRequestSchema>

export const OutputTypeSchema = Type.Union([Type.Literal('SDL'), Type.Literal('JSON')], {
  ref: 'OutputType',
})

export type OutputType = Static<typeof OutputTypeSchema>

export const GetIntrospectionSchemaRequestSchema = Type.Object(
  {},
  { ref: 'GetIntrospectionSchemaRequest' },
)

export type GetIntrospectionSchemaRequest = Static<typeof GetIntrospectionSchemaRequestSchema>

export const GetResolverRequestSchema = Type.Object({}, { ref: 'GetResolverRequest' })

export type GetResolverRequest = Static<typeof GetResolverRequestSchema>

export const GetSchemaCreationStatusRequestSchema = Type.Object(
  {},
  { ref: 'GetSchemaCreationStatusRequest' },
)

export type GetSchemaCreationStatusRequest = Static<typeof GetSchemaCreationStatusRequestSchema>

export const GetSourceApiAssociationRequestSchema = Type.Object(
  {},
  { ref: 'GetSourceApiAssociationRequest' },
)

export type GetSourceApiAssociationRequest = Static<typeof GetSourceApiAssociationRequestSchema>

export const GetTypeRequestSchema = Type.Object({}, { ref: 'GetTypeRequest' })

export type GetTypeRequest = Static<typeof GetTypeRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 25 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListApiKeysRequestSchema = Type.Object({}, { ref: 'ListApiKeysRequest' })

export type ListApiKeysRequest = Static<typeof ListApiKeysRequestSchema>

export const ListDataSourcesRequestSchema = Type.Object({}, { ref: 'ListDataSourcesRequest' })

export type ListDataSourcesRequest = Static<typeof ListDataSourcesRequestSchema>

export const ListDomainNamesRequestSchema = Type.Object({}, { ref: 'ListDomainNamesRequest' })

export type ListDomainNamesRequest = Static<typeof ListDomainNamesRequestSchema>

export const ListFunctionsRequestSchema = Type.Object({}, { ref: 'ListFunctionsRequest' })

export type ListFunctionsRequest = Static<typeof ListFunctionsRequestSchema>

export const OwnershipSchema = Type.Union(
  [Type.Literal('CURRENT_ACCOUNT'), Type.Literal('OTHER_ACCOUNTS')],
  { ref: 'Ownership' },
)

export type Ownership = Static<typeof OwnershipSchema>

export const ListGraphqlApisRequestSchema = Type.Object({}, { ref: 'ListGraphqlApisRequest' })

export type ListGraphqlApisRequest = Static<typeof ListGraphqlApisRequestSchema>

export const ListResolversByFunctionRequestSchema = Type.Object(
  {},
  { ref: 'ListResolversByFunctionRequest' },
)

export type ListResolversByFunctionRequest = Static<typeof ListResolversByFunctionRequestSchema>

export const ListResolversRequestSchema = Type.Object({}, { ref: 'ListResolversRequest' })

export type ListResolversRequest = Static<typeof ListResolversRequestSchema>

export const ListSourceApiAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'ListSourceApiAssociationsRequest' },
)

export type ListSourceApiAssociationsRequest = Static<typeof ListSourceApiAssociationsRequestSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^arn:aws:appsync:[A-Za-z0-9_/.-]{0,63}:\\d{12}:apis/[0-9A-Za-z_-]{26}$',
  minLength: 70,
  maxLength: 75,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTypesByAssociationRequestSchema = Type.Object(
  {},
  { ref: 'ListTypesByAssociationRequest' },
)

export type ListTypesByAssociationRequest = Static<typeof ListTypesByAssociationRequestSchema>

export const ListTypesRequestSchema = Type.Object({}, { ref: 'ListTypesRequest' })

export type ListTypesRequest = Static<typeof ListTypesRequestSchema>

export const StartSchemaCreationRequestSchema = Type.Object(
  {
    definition: Type.Intersect([
      BlobSchema,
      Type.Any({ description: 'The schema definition, in GraphQL schema language format.' }),
    ]),
  },
  { ref: 'StartSchemaCreationRequest' },
)

export type StartSchemaCreationRequest = Static<typeof StartSchemaCreationRequestSchema>

export const StartSchemaMergeRequestSchema = Type.Object({}, { ref: 'StartSchemaMergeRequest' })

export type StartSchemaMergeRequest = Static<typeof StartSchemaMergeRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'A <code>TagMap</code> object.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApiCacheRequestSchema = Type.Object(
  {
    ttl: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
      }),
    ]),
    apiCachingBehavior: Type.Intersect([
      ApiCachingBehaviorSchema,
      Type.Any({
        description:
          '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
      }),
    ]),
    type: Type.Intersect([
      ApiCacheTypeSchema,
      Type.Any({
        description:
          '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'UpdateApiCacheRequest',
    description: 'Represents the input of a <code>UpdateApiCache</code> operation.',
  },
)

export type UpdateApiCacheRequest = Static<typeof UpdateApiCacheRequestSchema>

export const UpdateApiKeyRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the purpose of the API key.' }),
      ]),
    ),
    expires: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'From the update time, the time after which the API key expires. The date is represented as seconds since the epoch. For more information, see .',
        }),
      ]),
    ),
  },
  { ref: 'UpdateApiKeyRequest' },
)

export type UpdateApiKeyRequest = Static<typeof UpdateApiKeyRequestSchema>

export const UpdateDataSourceRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new description for the data source.' }),
      ]),
    ),
    type: Type.Intersect([
      DataSourceTypeSchema,
      Type.Any({ description: 'The new data source type.' }),
    ]),
    serviceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The new service role Amazon Resource Name (ARN) for the data source.',
        }),
      ]),
    ),
    dynamodbConfig: Type.Optional(
      Type.Intersect([
        DynamodbDataSourceConfigSchema,
        Type.Any({ description: 'The new Amazon DynamoDB configuration.' }),
      ]),
    ),
    lambdaConfig: Type.Optional(
      Type.Intersect([
        LambdaDataSourceConfigSchema,
        Type.Any({ description: 'The new Lambda configuration.' }),
      ]),
    ),
    elasticsearchConfig: Type.Optional(
      Type.Intersect([
        ElasticsearchDataSourceConfigSchema,
        Type.Any({
          description:
            '<p>The new OpenSearch configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. Instead, use <a>UpdateDataSourceRequest$openSearchServiceConfig</a> to update an OpenSearch data source.</p>',
        }),
      ]),
    ),
    openSearchServiceConfig: Type.Optional(
      Type.Intersect([
        OpenSearchServiceDataSourceConfigSchema,
        Type.Any({ description: 'The new OpenSearch configuration.' }),
      ]),
    ),
    httpConfig: Type.Optional(
      Type.Intersect([
        HttpDataSourceConfigSchema,
        Type.Any({ description: 'The new HTTP endpoint configuration.' }),
      ]),
    ),
    relationalDatabaseConfig: Type.Optional(
      Type.Intersect([
        RelationalDatabaseDataSourceConfigSchema,
        Type.Any({ description: 'The new relational database configuration.' }),
      ]),
    ),
    eventBridgeConfig: Type.Optional(
      Type.Intersect([
        EventBridgeDataSourceConfigSchema,
        Type.Any({ description: 'The new Amazon EventBridge settings.' }),
      ]),
    ),
  },
  { ref: 'UpdateDataSourceRequest' },
)

export type UpdateDataSourceRequest = Static<typeof UpdateDataSourceRequestSchema>

export const UpdateDomainNameRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the <code>DomainName</code>.' }),
      ]),
    ),
  },
  { ref: 'UpdateDomainNameRequest' },
)

export type UpdateDomainNameRequest = Static<typeof UpdateDomainNameRequestSchema>

export const UpdateFunctionRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The <code>Function</code> name.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The <code>Function</code> description.' }),
      ]),
    ),
    dataSourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The <code>Function</code> <code>DataSource</code> name.' }),
    ]),
    requestMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({
          description:
            'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
        }),
      ]),
    ),
    responseMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({ description: 'The <code>Function</code> request mapping template.' }),
      ]),
    ),
    functionVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
        }),
      ]),
    ),
    syncConfig: Type.Optional(SyncConfigSchema),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum batching size for a resolver.' }),
      ]),
    ),
    runtime: Type.Optional(AppSyncRuntimeSchema),
    code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionRequest' },
)

export type UpdateFunctionRequest = Static<typeof UpdateFunctionRequestSchema>

export const UpdateGraphqlApiRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The new name for the <code>GraphqlApi</code> object.' }),
    ]),
    logConfig: Type.Optional(
      Type.Intersect([
        LogConfigSchema,
        Type.Any({
          description:
            'The Amazon CloudWatch Logs configuration for the <code>GraphqlApi</code> object.',
        }),
      ]),
    ),
    authenticationType: Type.Optional(
      Type.Intersect([
        AuthenticationTypeSchema,
        Type.Any({
          description: 'The new authentication type for the <code>GraphqlApi</code> object.',
        }),
      ]),
    ),
    userPoolConfig: Type.Optional(
      Type.Intersect([
        UserPoolConfigSchema,
        Type.Any({
          description:
            'The new Amazon Cognito user pool configuration for the <code>~GraphqlApi</code> object.',
        }),
      ]),
    ),
    openIDConnectConfig: Type.Optional(
      Type.Intersect([
        OpenIDConnectConfigSchema,
        Type.Any({
          description: 'The OpenID Connect configuration for the <code>GraphqlApi</code> object.',
        }),
      ]),
    ),
    additionalAuthenticationProviders: Type.Optional(
      Type.Intersect([
        AdditionalAuthenticationProvidersSchema,
        Type.Any({
          description:
            'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
        }),
      ]),
    ),
    xrayEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
        }),
      ]),
    ),
    lambdaAuthorizerConfig: Type.Optional(
      Type.Intersect([
        LambdaAuthorizerConfigSchema,
        Type.Any({ description: 'Configuration for Lambda function authorization.' }),
      ]),
    ),
    mergedApiExecutionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
        }),
      ]),
    ),
    ownerContact: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGraphqlApiRequest' },
)

export type UpdateGraphqlApiRequest = Static<typeof UpdateGraphqlApiRequestSchema>

export const UpdateResolverRequestSchema = Type.Object(
  {
    dataSourceName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The new data source name.' })]),
    ),
    requestMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({
          description:
            '<p>The new request mapping template.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
        }),
      ]),
    ),
    responseMappingTemplate: Type.Optional(
      Type.Intersect([
        MappingTemplateSchema,
        Type.Any({ description: 'The new response mapping template.' }),
      ]),
    ),
    kind: Type.Optional(
      Type.Intersect([
        ResolverKindSchema,
        Type.Any({
          description:
            '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
        }),
      ]),
    ),
    pipelineConfig: Type.Optional(
      Type.Intersect([
        PipelineConfigSchema,
        Type.Any({ description: 'The <code>PipelineConfig</code>.' }),
      ]),
    ),
    syncConfig: Type.Optional(
      Type.Intersect([
        SyncConfigSchema,
        Type.Any({
          description:
            'The <code>SyncConfig</code> for a resolver attached to a versioned data source.',
        }),
      ]),
    ),
    cachingConfig: Type.Optional(
      Type.Intersect([
        CachingConfigSchema,
        Type.Any({ description: 'The caching configuration for the resolver.' }),
      ]),
    ),
    maxBatchSize: Type.Optional(
      Type.Intersect([
        MaxBatchSizeSchema,
        Type.Any({ description: 'The maximum batching size for a resolver.' }),
      ]),
    ),
    runtime: Type.Optional(AppSyncRuntimeSchema),
    code: Type.Optional(
      Type.Intersect([
        CodeSchema,
        Type.Any({
          description:
            'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResolverRequest' },
)

export type UpdateResolverRequest = Static<typeof UpdateResolverRequestSchema>

export const UpdateSourceApiAssociationRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description field.' })]),
    ),
    sourceApiAssociationConfig: Type.Optional(
      Type.Intersect([
        SourceApiAssociationConfigSchema,
        Type.Any({ description: 'The <code>SourceApiAssociationConfig</code> object data.' }),
      ]),
    ),
  },
  { ref: 'UpdateSourceApiAssociationRequest' },
)

export type UpdateSourceApiAssociationRequest = Static<
  typeof UpdateSourceApiAssociationRequestSchema
>

export const UpdateTypeRequestSchema = Type.Object(
  {
    definition: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The new definition.' })]),
    ),
    format: Type.Intersect([
      TypeDefinitionFormatSchema,
      Type.Any({ description: 'The new type format: SDL or JSON.' }),
    ]),
  },
  { ref: 'UpdateTypeRequest' },
)

export type UpdateTypeRequest = Static<typeof UpdateTypeRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
