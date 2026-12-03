import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DomainNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(253),
  ),
  v.metadata({ ref: 'DomainName' }),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const AssociationStatusSchema = v.pipe(
  v.picklist(['PROCESSING', 'FAILED', 'SUCCESS']),
  v.metadata({ ref: 'AssociationStatus' }),
)

export type AssociationStatus = v.InferOutput<typeof AssociationStatusSchema>

export const ApiAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domainName: v.intersect([
          DomainNameSchema,
          v.pipe(v.any(), v.description('The domain name.')),
        ]),
        apiId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API ID.'))]),
        associationStatus: v.intersect([
          AssociationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Identifies the status of an association.</p> <ul> <li> <p> <b>PROCESSING</b>: The API association is being created. You cannot modify association requests during processing.</p> </li> <li> <p> <b>SUCCESS</b>: The API association was successful. You can modify associations after success.</p> </li> <li> <p> <b>FAILED</b>: The API association has failed. You can modify associations after failure.</p> </li> </ul>',
            ),
          ),
        ]),
        deploymentDetail: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Details about the last deployment status.')),
        ]),
      }),
    ),
    v.description('Describes an <code>ApiAssociation</code> object.'),
  ),
  v.metadata({ ref: 'ApiAssociation' }),
)

export type ApiAssociation = v.InferOutput<typeof ApiAssociationSchema>

export const AssociateApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiAssociation: v.intersect([
        ApiAssociationSchema,
        v.pipe(v.any(), v.description('The <code>ApiAssociation</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateApiResponse' }),
)

export type AssociateApiResponse = v.InferOutput<typeof AssociateApiResponseSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const MergeTypeSchema = v.pipe(
  v.picklist(['MANUAL_MERGE', 'AUTO_MERGE']),
  v.metadata({ ref: 'MergeType' }),
)

export type MergeType = v.InferOutput<typeof MergeTypeSchema>

export const SourceApiAssociationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mergeType: v.intersect([
          MergeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes properties used to specify configurations related to a source API.'),
  ),
  v.metadata({ ref: 'SourceApiAssociationConfig' }),
)

export type SourceApiAssociationConfig = v.InferOutput<typeof SourceApiAssociationConfigSchema>

export const SourceApiAssociationStatusSchema = v.pipe(
  v.picklist([
    'MERGE_SCHEDULED',
    'MERGE_FAILED',
    'MERGE_SUCCESS',
    'MERGE_IN_PROGRESS',
    'AUTO_MERGE_SCHEDULE_FAILED',
    'DELETION_SCHEDULED',
    'DELETION_IN_PROGRESS',
    'DELETION_FAILED',
  ]),
  v.metadata({ ref: 'SourceApiAssociationStatus' }),
)

export type SourceApiAssociationStatus = v.InferOutput<typeof SourceApiAssociationStatusSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const SourceApiAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        associationId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID generated by the AppSync service for the source API association.',
            ),
          ),
        ]),
        associationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the source API association.'),
          ),
        ]),
        sourceApiId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the AppSync source API.')),
        ]),
        sourceApiArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the AppSync source API.'),
          ),
        ]),
        mergedApiArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the AppSync Merged API.'),
          ),
        ]),
        mergedApiId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the AppSync Merged API.')),
        ]),
        description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description field.')),
        ]),
        sourceApiAssociationConfig: v.intersect([
          SourceApiAssociationConfigSchema,
          v.pipe(
            v.any(),
            v.description('The <code>SourceApiAssociationConfig</code> object data.'),
          ),
        ]),
        sourceApiAssociationStatus: v.intersect([
          SourceApiAssociationStatusSchema,
          v.pipe(v.any(), v.description('The state of the source API association.')),
        ]),
        sourceApiAssociationStatusDetail: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The detailed message related to the current state of the source API association.',
            ),
          ),
        ]),
        lastSuccessfulMergeDate: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The datetime value of the last successful merge of the source API association. The result will be in UTC format and your local time zone.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes the configuration of a source API. A source API is a GraphQL API that is linked to a merged API. There can be multiple source APIs attached to each merged API. When linked to a merged API, the source API\'s schema, data sources, and resolvers will be combined with other linked source API data to form a new, singular API. </p> <p>Source APIs can originate from your account or from other accounts via Amazon Web Services Resource Access Manager. For more information about sharing resources from other accounts, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/what-is.html">What is Amazon Web Services Resource Access Manager?</a> in the <i>Amazon Web Services Resource Access Manager</i> guide.</p>',
    ),
  ),
  v.metadata({ ref: 'SourceApiAssociation' }),
)

export type SourceApiAssociation = v.InferOutput<typeof SourceApiAssociationSchema>

export const AssociateMergedGraphqlApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociation: v.intersect([
        SourceApiAssociationSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociation</code> object data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateMergedGraphqlApiResponse' }),
)

export type AssociateMergedGraphqlApiResponse = v.InferOutput<
  typeof AssociateMergedGraphqlApiResponseSchema
>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const AssociateSourceGraphqlApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociation: v.intersect([
        SourceApiAssociationSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociation</code> object data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateSourceGraphqlApiResponse' }),
)

export type AssociateSourceGraphqlApiResponse = v.InferOutput<
  typeof AssociateSourceGraphqlApiResponseSchema
>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const ApiCachingBehaviorSchema = v.pipe(
  v.picklist(['FULL_REQUEST_CACHING', 'PER_RESOLVER_CACHING']),
  v.metadata({ ref: 'ApiCachingBehavior' }),
)

export type ApiCachingBehavior = v.InferOutput<typeof ApiCachingBehaviorSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ApiCacheTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ApiCacheType' }),
)

export type ApiCacheType = v.InferOutput<typeof ApiCacheTypeSchema>

export const ApiCacheStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'CREATING', 'DELETING', 'MODIFYING', 'FAILED']),
  v.metadata({ ref: 'ApiCacheStatus' }),
)

export type ApiCacheStatus = v.InferOutput<typeof ApiCacheStatusSchema>

export const ApiCacheSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ttl: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
            ),
          ),
        ]),
        apiCachingBehavior: v.intersect([
          ApiCachingBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
            ),
          ),
        ]),
        transitEncryptionEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Transit encryption flag when connecting to cache. You cannot update this setting after creation.',
            ),
          ),
        ]),
        atRestEncryptionEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'At-rest encryption flag for cache. You cannot update this setting after creation.',
            ),
          ),
        ]),
        type: v.intersect([
          ApiCacheTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
            ),
          ),
        ]),
        status: v.intersect([
          ApiCacheStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The cache instance status.</p> <ul> <li> <p> <b>AVAILABLE</b>: The instance is available for use.</p> </li> <li> <p> <b>CREATING</b>: The instance is currently creating.</p> </li> <li> <p> <b>DELETING</b>: The instance is currently deleting.</p> </li> <li> <p> <b>MODIFYING</b>: The instance is currently modifying.</p> </li> <li> <p> <b>FAILED</b>: The instance has failed creation.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The <code>ApiCache</code> object.'),
  ),
  v.metadata({ ref: 'ApiCache' }),
)

export type ApiCache = v.InferOutput<typeof ApiCacheSchema>

export const CreateApiCacheResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCache: v.intersect([
          ApiCacheSchema,
          v.pipe(v.any(), v.description('The <code>ApiCache</code> object.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>CreateApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'CreateApiCacheResponse' }),
)

export type CreateApiCacheResponse = v.InferOutput<typeof CreateApiCacheResponseSchema>

export const ApiKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API key ID.'))]),
        description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the purpose of the API key.')),
        ]),
        expires: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time after which the API key expires. The date is represented as seconds since the epoch, rounded down to the nearest hour.',
            ),
          ),
        ]),
        deletes: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time after which the API key is deleted. The date is represented as seconds since the epoch, rounded down to the nearest hour.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Describes an API key.</p> <p>Customers invoke AppSync GraphQL API operations with API keys as an identity mechanism. There are two key versions:</p> <p> <b>da1</b>: We introduced this version at launch in November 2017. These keys always expire after 7 days. Amazon DynamoDB TTL manages key expiration. These keys ceased to be valid after February 21, 2018, and they should no longer be used.</p> <ul> <li> <p> <code>ListApiKeys</code> returns the expiration time in milliseconds.</p> </li> <li> <p> <code>CreateApiKey</code> returns the expiration time in milliseconds.</p> </li> <li> <p> <code>UpdateApiKey</code> is not available for this key version.</p> </li> <li> <p> <code>DeleteApiKey</code> deletes the item from the table.</p> </li> <li> <p>Expiration is stored in DynamoDB as milliseconds. This results in a bug where keys are not automatically deleted because DynamoDB expects the TTL to be stored in seconds. As a one-time action, we deleted these keys from the table on February 21, 2018.</p> </li> </ul> <p> <b>da2</b>: We introduced this version in February 2018 when AppSync added support to extend key expiration.</p> <ul> <li> <p> <code>ListApiKeys</code> returns the expiration time and deletion time in seconds.</p> </li> <li> <p> <code>CreateApiKey</code> returns the expiration time and deletion time in seconds and accepts a user-provided expiration time in seconds.</p> </li> <li> <p> <code>UpdateApiKey</code> returns the expiration time and and deletion time in seconds and accepts a user-provided expiration time in seconds. Expired API keys are kept for 60 days after the expiration time. You can update the key expiration time as long as the key isn't deleted.</p> </li> <li> <p> <code>DeleteApiKey</code> deletes the item from the table.</p> </li> <li> <p>Expiration is stored in DynamoDB as seconds. After the expiration time, using the key to authenticate will fail. However, you can reinstate the key before deletion.</p> </li> <li> <p>Deletion is stored in DynamoDB as seconds. The key is deleted after deletion time.</p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'ApiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const CreateApiKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.intersect([ApiKeySchema, v.pipe(v.any(), v.description('The API key.'))]),
    }),
  ),
  v.metadata({ ref: 'CreateApiKeyResponse' }),
)

export type CreateApiKeyResponse = v.InferOutput<typeof CreateApiKeyResponseSchema>

export const ApiKeyLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApiKeyLimitExceededException' }),
)

export type ApiKeyLimitExceededException = v.InferOutput<typeof ApiKeyLimitExceededExceptionSchema>

export const ApiKeyValidityOutOfBoundsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApiKeyValidityOutOfBoundsException' }),
)

export type ApiKeyValidityOutOfBoundsException = v.InferOutput<
  typeof ApiKeyValidityOutOfBoundsExceptionSchema
>

export const ResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[_A-Za-z][_0-9A-Za-z]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
  v.metadata({ ref: 'ResourceName' }),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const DataSourceTypeSchema = v.pipe(
  v.picklist([
    'AWS_LAMBDA',
    'AMAZON_DYNAMODB',
    'AMAZON_ELASTICSEARCH',
    'NONE',
    'HTTP',
    'RELATIONAL_DATABASE',
    'AMAZON_OPENSEARCH_SERVICE',
    'AMAZON_EVENTBRIDGE',
  ]),
  v.metadata({ ref: 'DataSourceType' }),
)

export type DataSourceType = v.InferOutput<typeof DataSourceTypeSchema>

export const DeltaSyncConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        baseTableTTL: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description('The number of minutes that an Item is stored in the data source.'),
          ),
        ]),
        deltaSyncTableName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Delta Sync table name.')),
        ]),
        deltaSyncTableTTL: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of minutes that a Delta Sync log entry is stored in the Delta Sync table.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a Delta Sync configuration.'),
  ),
  v.metadata({ ref: 'DeltaSyncConfig' }),
)

export type DeltaSyncConfig = v.InferOutput<typeof DeltaSyncConfigSchema>

export const DynamodbDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      tableName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The table name.'))]),
      awsRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region.')),
      ]),
      useCallerCredentials: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Set to TRUE to use Amazon Cognito credentials with this data source.'),
          ),
        ]),
      ),
      deltaSyncConfig: v.optional(
        v.intersect([
          DeltaSyncConfigSchema,
          v.pipe(
            v.any(),
            v.description('The <code>DeltaSyncConfig</code> for a versioned data source.'),
          ),
        ]),
      ),
      versioned: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set to TRUE to use Conflict Detection and Resolution with this data source.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes an Amazon DynamoDB data source configuration.'),
  ),
  v.metadata({ ref: 'DynamodbDataSourceConfig' }),
)

export type DynamodbDataSourceConfig = v.InferOutput<typeof DynamodbDataSourceConfigSchema>

export const LambdaDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      lambdaFunctionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the Lambda function.')),
      ]),
    }),
    v.description('Describes an Lambda data source configuration.'),
  ),
  v.metadata({ ref: 'LambdaDataSourceConfig' }),
)

export type LambdaDataSourceConfig = v.InferOutput<typeof LambdaDataSourceConfigSchema>

export const ElasticsearchDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      endpoint: v.intersect([StringSchema, v.pipe(v.any(), v.description('The endpoint.'))]),
      awsRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region.')),
      ]),
    }),
    v.description(
      '<p>Describes an OpenSearch data source configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>OpenSearchServiceDataSourceConfig</a> to specify an OpenSearch data source.</p>',
    ),
  ),
  v.metadata({ ref: 'ElasticsearchDataSourceConfig' }),
)

export type ElasticsearchDataSourceConfig = v.InferOutput<
  typeof ElasticsearchDataSourceConfigSchema
>

export const OpenSearchServiceDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      endpoint: v.intersect([StringSchema, v.pipe(v.any(), v.description('The endpoint.'))]),
      awsRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region.')),
      ]),
    }),
    v.description('Describes an OpenSearch data source configuration.'),
  ),
  v.metadata({ ref: 'OpenSearchServiceDataSourceConfig' }),
)

export type OpenSearchServiceDataSourceConfig = v.InferOutput<
  typeof OpenSearchServiceDataSourceConfigSchema
>

export const AuthorizationTypeSchema = v.pipe(
  v.literal('AWS_IAM'),
  v.metadata({ ref: 'AuthorizationType' }),
)

export type AuthorizationType = v.InferOutput<typeof AuthorizationTypeSchema>

export const AwsIamConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        signingRegion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The signing Amazon Web Services Region for IAM authorization.'),
          ),
        ]),
        signingServiceName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The signing service name for IAM authorization.')),
        ]),
      }),
    ),
    v.description('The Identity and Access Management (IAM) configuration.'),
  ),
  v.metadata({ ref: 'AwsIamConfig' }),
)

export type AwsIamConfig = v.InferOutput<typeof AwsIamConfigSchema>

export const AuthorizationConfigSchema = v.pipe(
  v.pipe(
    v.object({
      authorizationType: v.intersect([
        AuthorizationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The authorization type that the HTTP endpoint requires.</p> <ul> <li> <p> <b>AWS_IAM</b>: The authorization type is Signature Version 4 (SigV4).</p> </li> </ul>',
          ),
        ),
      ]),
      awsIamConfig: v.optional(
        v.intersect([
          AwsIamConfigSchema,
          v.pipe(v.any(), v.description('The Identity and Access Management (IAM) settings.')),
        ]),
      ),
    }),
    v.description(
      'The authorization configuration in case the HTTP endpoint requires authorization.',
    ),
  ),
  v.metadata({ ref: 'AuthorizationConfig' }),
)

export type AuthorizationConfig = v.InferOutput<typeof AuthorizationConfigSchema>

export const HttpDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endpoint: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The HTTP URL endpoint. You can specify either the domain name or IP, and port combination, and the URL scheme must be HTTP or HTTPS. If you don't specify the port, AppSync uses the default port 80 for the HTTP endpoint and port 443 for HTTPS endpoints.",
            ),
          ),
        ]),
        authorizationConfig: v.intersect([
          AuthorizationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The authorization configuration in case the HTTP endpoint requires authorization.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an HTTP data source configuration.'),
  ),
  v.metadata({ ref: 'HttpDataSourceConfig' }),
)

export type HttpDataSourceConfig = v.InferOutput<typeof HttpDataSourceConfigSchema>

export const RelationalDatabaseSourceTypeSchema = v.pipe(
  v.literal('RDS_HTTP_ENDPOINT'),
  v.metadata({ ref: 'RelationalDatabaseSourceType' }),
)

export type RelationalDatabaseSourceType = v.InferOutput<typeof RelationalDatabaseSourceTypeSchema>

export const RdsHttpEndpointConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        awsRegion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Amazon Web Services Region for Amazon RDS HTTP endpoint.'),
          ),
        ]),
        dbClusterIdentifier: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Amazon RDS cluster Amazon Resource Name (ARN).')),
        ]),
        databaseName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Logical database name.')),
        ]),
        schema: v.intersect([StringSchema, v.pipe(v.any(), v.description('Logical schema name.'))]),
        awsSecretStoreArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Web Services secret store Amazon Resource Name (ARN) for database credentials.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The Amazon Relational Database Service (Amazon RDS) HTTP endpoint configuration.',
    ),
  ),
  v.metadata({ ref: 'RdsHttpEndpointConfig' }),
)

export type RdsHttpEndpointConfig = v.InferOutput<typeof RdsHttpEndpointConfigSchema>

export const RelationalDatabaseDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        relationalDatabaseSourceType: v.intersect([
          RelationalDatabaseSourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Source type for the relational database.</p> <ul> <li> <p> <b>RDS_HTTP_ENDPOINT</b>: The relational database source type is an Amazon Relational Database Service (Amazon RDS) HTTP endpoint.</p> </li> </ul>',
            ),
          ),
        ]),
        rdsHttpEndpointConfig: v.intersect([
          RdsHttpEndpointConfigSchema,
          v.pipe(v.any(), v.description('Amazon RDS HTTP endpoint settings.')),
        ]),
      }),
    ),
    v.description('Describes a relational database data source configuration.'),
  ),
  v.metadata({ ref: 'RelationalDatabaseDataSourceConfig' }),
)

export type RelationalDatabaseDataSourceConfig = v.InferOutput<
  typeof RelationalDatabaseDataSourceConfigSchema
>

export const EventBridgeDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      eventBusArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the event bus. For more information about event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html">Amazon EventBridge event buses</a>.',
          ),
        ),
      ]),
    }),
    v.description('Describes an Amazon EventBridge bus data source configuration.'),
  ),
  v.metadata({ ref: 'EventBridgeDataSourceConfig' }),
)

export type EventBridgeDataSourceConfig = v.InferOutput<typeof EventBridgeDataSourceConfigSchema>

export const DataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The data source Amazon Resource Name (ARN).')),
        ]),
        name: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the data source.')),
        ]),
        description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the data source.')),
        ]),
        type: v.intersect([
          DataSourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of the data source.</p> <ul> <li> <p> <b>AWS_LAMBDA</b>: The data source is an Lambda function.</p> </li> <li> <p> <b>AMAZON_DYNAMODB</b>: The data source is an Amazon DynamoDB table.</p> </li> <li> <p> <b>AMAZON_ELASTICSEARCH</b>: The data source is an Amazon OpenSearch Service domain.</p> </li> <li> <p> <b>AMAZON_OPENSEARCH_SERVICE</b>: The data source is an Amazon OpenSearch Service domain.</p> </li> <li> <p> <b>AMAZON_EVENTBRIDGE</b>: The data source is an Amazon EventBridge configuration.</p> </li> <li> <p> <b>NONE</b>: There is no data source. Use this type when you want to invoke a GraphQL operation without connecting to a data source, such as when you're performing data transformation with resolvers or invoking a subscription from a mutation.</p> </li> <li> <p> <b>HTTP</b>: The data source is an HTTP endpoint.</p> </li> <li> <p> <b>RELATIONAL_DATABASE</b>: The data source is a relational database.</p> </li> </ul>",
            ),
          ),
        ]),
        serviceRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Identity and Access Management (IAM) service role Amazon Resource Name (ARN) for the data source. The system assumes this role when accessing the data source.',
            ),
          ),
        ]),
        dynamodbConfig: v.intersect([
          DynamodbDataSourceConfigSchema,
          v.pipe(v.any(), v.description('DynamoDB settings.')),
        ]),
        lambdaConfig: v.intersect([
          LambdaDataSourceConfigSchema,
          v.pipe(v.any(), v.description('Lambda settings.')),
        ]),
        elasticsearchConfig: v.intersect([
          ElasticsearchDataSourceConfigSchema,
          v.pipe(v.any(), v.description('Amazon OpenSearch Service settings.')),
        ]),
        openSearchServiceConfig: v.intersect([
          OpenSearchServiceDataSourceConfigSchema,
          v.pipe(v.any(), v.description('Amazon OpenSearch Service settings.')),
        ]),
        httpConfig: v.intersect([
          HttpDataSourceConfigSchema,
          v.pipe(v.any(), v.description('HTTP endpoint settings.')),
        ]),
        relationalDatabaseConfig: v.intersect([
          RelationalDatabaseDataSourceConfigSchema,
          v.pipe(v.any(), v.description('Relational database settings.')),
        ]),
        eventBridgeConfig: v.intersect([
          EventBridgeDataSourceConfigSchema,
          v.pipe(v.any(), v.description('Amazon EventBridge settings.')),
        ]),
      }),
    ),
    v.description('Describes a data source.'),
  ),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const CreateDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('The <code>DataSource</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDataSourceResponse' }),
)

export type CreateDataSourceResponse = v.InferOutput<typeof CreateDataSourceResponseSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const CertificateArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\d{12}:(certificate|server-certificate)\/[0-9A-Za-z_\/-]*$/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'CertificateArn' }),
)

export type CertificateArn = v.InferOutput<typeof CertificateArnSchema>

export const DomainNameConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domainName: v.intersect([
          DomainNameSchema,
          v.pipe(v.any(), v.description('The domain name.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the <code>DomainName</code> configuration.'),
          ),
        ]),
        certificateArn: v.intersect([
          CertificateArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the certificate. This can be an Certificate Manager (ACM) certificate or an Identity and Access Management (IAM) server certificate.',
            ),
          ),
        ]),
        appsyncDomainName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The domain name that AppSync provides.')),
        ]),
        hostedZoneId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of your Amazon Route 53 hosted zone.')),
        ]),
      }),
    ),
    v.description('Describes a configuration for a custom domain.'),
  ),
  v.metadata({ ref: 'DomainNameConfig' }),
)

export type DomainNameConfig = v.InferOutput<typeof DomainNameConfigSchema>

export const CreateDomainNameResponseSchema = v.pipe(
  v.partial(
    v.object({
      domainNameConfig: v.intersect([
        DomainNameConfigSchema,
        v.pipe(v.any(), v.description('The configuration for the <code>DomainName</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDomainNameResponse' }),
)

export type CreateDomainNameResponse = v.InferOutput<typeof CreateDomainNameResponseSchema>

export const MappingTemplateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(65536)),
  v.metadata({ ref: 'MappingTemplate' }),
)

export type MappingTemplate = v.InferOutput<typeof MappingTemplateSchema>

export const ConflictHandlerTypeSchema = v.pipe(
  v.picklist(['OPTIMISTIC_CONCURRENCY', 'LAMBDA', 'AUTOMERGE', 'NONE']),
  v.metadata({ ref: 'ConflictHandlerType' }),
)

export type ConflictHandlerType = v.InferOutput<typeof ConflictHandlerTypeSchema>

export const ConflictDetectionTypeSchema = v.pipe(
  v.picklist(['VERSION', 'NONE']),
  v.metadata({ ref: 'ConflictDetectionType' }),
)

export type ConflictDetectionType = v.InferOutput<typeof ConflictDetectionTypeSchema>

export const LambdaConflictHandlerConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lambdaConflictHandlerArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) for the Lambda function to use as the Conflict Handler.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The <code>LambdaConflictHandlerConfig</code> object when configuring <code>LAMBDA</code> as the Conflict Handler.',
    ),
  ),
  v.metadata({ ref: 'LambdaConflictHandlerConfig' }),
)

export type LambdaConflictHandlerConfig = v.InferOutput<typeof LambdaConflictHandlerConfigSchema>

export const SyncConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conflictHandler: v.intersect([
          ConflictHandlerTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
            ),
          ),
        ]),
        conflictDetection: v.intersect([
          ConflictDetectionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
            ),
          ),
        ]),
        lambdaConflictHandlerConfig: v.intersect([
          LambdaConflictHandlerConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
    ),
  ),
  v.metadata({ ref: 'SyncConfig' }),
)

export type SyncConfig = v.InferOutput<typeof SyncConfigSchema>

export const MaxBatchSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2000)),
  v.metadata({ ref: 'MaxBatchSize' }),
)

export type MaxBatchSize = v.InferOutput<typeof MaxBatchSizeSchema>

export const RuntimeNameSchema = v.pipe(v.literal('APPSYNC_JS'), v.metadata({ ref: 'RuntimeName' }))

export type RuntimeName = v.InferOutput<typeof RuntimeNameSchema>

export const AppSyncRuntimeSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        RuntimeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
          ),
        ),
      ]),
      runtimeVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
    ),
  ),
  v.metadata({ ref: 'AppSyncRuntime' }),
)

export type AppSyncRuntime = v.InferOutput<typeof AppSyncRuntimeSchema>

export const CodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
  v.metadata({ ref: 'Code' }),
)

export type Code = v.InferOutput<typeof CodeSchema>

export const FunctionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        functionId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A unique ID representing the <code>Function</code> object.'),
          ),
        ]),
        functionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the <code>Function</code> object.'),
          ),
        ]),
        name: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the <code>Function</code> object.')),
        ]),
        description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The <code>Function</code> description.')),
        ]),
        dataSourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the <code>DataSource</code>.')),
        ]),
        requestMappingTemplate: v.intersect([
          MappingTemplateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
            ),
          ),
        ]),
        responseMappingTemplate: v.intersect([
          MappingTemplateSchema,
          v.pipe(v.any(), v.description('The <code>Function</code> response mapping template.')),
        ]),
        functionVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version of the request mapping template. Currently, only the 2018-05-29 version of the template is supported.',
            ),
          ),
        ]),
        syncConfig: SyncConfigSchema,
        maxBatchSize: v.intersect([
          MaxBatchSizeSchema,
          v.pipe(v.any(), v.description('The maximum batching size for a resolver.')),
        ]),
        runtime: AppSyncRuntimeSchema,
        code: v.intersect([
          CodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A function is a reusable entity. You can use multiple functions to compose the resolver logic.',
    ),
  ),
  v.metadata({ ref: 'FunctionConfiguration' }),
)

export type FunctionConfiguration = v.InferOutput<typeof FunctionConfigurationSchema>

export const CreateFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      functionConfiguration: v.intersect([
        FunctionConfigurationSchema,
        v.pipe(v.any(), v.description('The <code>Function</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFunctionResponse' }),
)

export type CreateFunctionResponse = v.InferOutput<typeof CreateFunctionResponseSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT', 'AWS_LAMBDA']),
  v.metadata({ ref: 'AuthenticationType' }),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const FieldLogLevelSchema = v.pipe(
  v.picklist(['NONE', 'ERROR', 'ALL']),
  v.metadata({ ref: 'FieldLogLevel' }),
)

export type FieldLogLevel = v.InferOutput<typeof FieldLogLevelSchema>

export const LogConfigSchema = v.pipe(
  v.pipe(
    v.object({
      fieldLogLevel: v.intersect([
        FieldLogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
      cloudWatchLogsRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service role that AppSync assumes to publish to CloudWatch logs in your account.',
          ),
        ),
      ]),
      excludeVerboseContent: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The Amazon CloudWatch Logs configuration.'),
  ),
  v.metadata({ ref: 'LogConfig' }),
)

export type LogConfig = v.InferOutput<typeof LogConfigSchema>

export const DefaultActionSchema = v.pipe(
  v.picklist(['ALLOW', 'DENY']),
  v.metadata({ ref: 'DefaultAction' }),
)

export type DefaultAction = v.InferOutput<typeof DefaultActionSchema>

export const UserPoolConfigSchema = v.pipe(
  v.pipe(
    v.object({
      userPoolId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The user pool ID.'))]),
      awsRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region in which the user pool was created.'),
        ),
      ]),
      defaultAction: v.intersect([
        DefaultActionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
          ),
        ),
      ]),
      appIdClientRegex: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes an Amazon Cognito user pool configuration.'),
  ),
  v.metadata({ ref: 'UserPoolConfig' }),
)

export type UserPoolConfig = v.InferOutput<typeof UserPoolConfigSchema>

export const OpenIDConnectConfigSchema = v.pipe(
  v.pipe(
    v.object({
      issuer: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.',
          ),
        ),
      ]),
      clientId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.',
            ),
          ),
        ]),
      ),
      iatTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of milliseconds that a token is valid after it's issued to a user.",
            ),
          ),
        ]),
      ),
      authTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of milliseconds that a token is valid after being authenticated.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes an OpenID Connect (OIDC) configuration.'),
  ),
  v.metadata({ ref: 'OpenIDConnectConfig' }),
)

export type OpenIDConnectConfig = v.InferOutput<typeof OpenIDConnectConfigSchema>

export const MapOfStringToStringSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'MapOfStringToString' }),
)

export type MapOfStringToString = v.InferOutput<typeof MapOfStringToStringSchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\s\w+-=\.:\/@]*$/), v.maxCodePoints(256)),
    v.description('The value for the tag.'),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.pipe(
    v.record(v.string(), TagValueSchema),
    v.description(
      'A map with keys of <code>TagKey</code> objects and values of <code>TagValue</code> objects.',
    ),
  ),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const CognitoUserPoolConfigSchema = v.pipe(
  v.pipe(
    v.object({
      userPoolId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The user pool ID.'))]),
      awsRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region in which the user pool was created.'),
        ),
      ]),
      appIdClientRegex: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes an Amazon Cognito user pool configuration.'),
  ),
  v.metadata({ ref: 'CognitoUserPoolConfig' }),
)

export type CognitoUserPoolConfig = v.InferOutput<typeof CognitoUserPoolConfigSchema>

export const TTLSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
  v.metadata({ ref: 'TTL' }),
)

export type TTL = v.InferOutput<typeof TTLSchema>

export const LambdaAuthorizerConfigSchema = v.pipe(
  v.pipe(
    v.object({
      authorizerResultTtlInSeconds: v.optional(
        v.intersect([
          TTLSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.",
            ),
          ),
        ]),
      ),
      authorizerUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name "arn:aws:lambda:us-east-2:111122223333:function:my-function" --statement-id "appsync" --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>',
          ),
        ),
      ]),
      identityValidationExpression: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A regular expression for validation of tokens before the Lambda function is called.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A <code>LambdaAuthorizerConfig</code> specifies how to authorize AppSync API access when using the <code>AWS_LAMBDA</code> authorizer mode. Be aware that an AppSync API can have only one Lambda authorizer configured at a time.',
    ),
  ),
  v.metadata({ ref: 'LambdaAuthorizerConfig' }),
)

export type LambdaAuthorizerConfig = v.InferOutput<typeof LambdaAuthorizerConfigSchema>

export const AdditionalAuthenticationProviderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authenticationType: v.intersect([
          AuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.',
            ),
          ),
        ]),
        openIDConnectConfig: v.intersect([
          OpenIDConnectConfigSchema,
          v.pipe(v.any(), v.description('The OIDC configuration.')),
        ]),
        userPoolConfig: v.intersect([
          CognitoUserPoolConfigSchema,
          v.pipe(v.any(), v.description('The Amazon Cognito user pool configuration.')),
        ]),
        lambdaAuthorizerConfig: v.intersect([
          LambdaAuthorizerConfigSchema,
          v.pipe(v.any(), v.description('Configuration for Lambda function authorization.')),
        ]),
      }),
    ),
    v.description('Describes an additional authentication provider.'),
  ),
  v.metadata({ ref: 'AdditionalAuthenticationProvider' }),
)

export type AdditionalAuthenticationProvider = v.InferOutput<
  typeof AdditionalAuthenticationProviderSchema
>

export const AdditionalAuthenticationProvidersSchema = v.pipe(
  v.array(AdditionalAuthenticationProviderSchema),
  v.metadata({ ref: 'AdditionalAuthenticationProviders' }),
)

export type AdditionalAuthenticationProviders = v.InferOutput<
  typeof AdditionalAuthenticationProvidersSchema
>

export const GraphQLApiVisibilitySchema = v.pipe(
  v.picklist(['GLOBAL', 'PRIVATE']),
  v.metadata({ ref: 'GraphQLApiVisibility' }),
)

export type GraphQLApiVisibility = v.InferOutput<typeof GraphQLApiVisibilitySchema>

export const GraphQLApiTypeSchema = v.pipe(
  v.picklist(['GRAPHQL', 'MERGED']),
  v.metadata({ ref: 'GraphQLApiType' }),
)

export type GraphQLApiType = v.InferOutput<typeof GraphQLApiTypeSchema>

export const GraphqlApiSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([ResourceNameSchema, v.pipe(v.any(), v.description('The API name.'))]),
        apiId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The API ID.'))]),
        authenticationType: v.intersect([
          AuthenticationTypeSchema,
          v.pipe(v.any(), v.description('The authentication type.')),
        ]),
        logConfig: v.intersect([
          LogConfigSchema,
          v.pipe(v.any(), v.description('The Amazon CloudWatch Logs configuration.')),
        ]),
        userPoolConfig: v.intersect([
          UserPoolConfigSchema,
          v.pipe(v.any(), v.description('The Amazon Cognito user pool configuration.')),
        ]),
        openIDConnectConfig: v.intersect([
          OpenIDConnectConfigSchema,
          v.pipe(v.any(), v.description('The OpenID Connect configuration.')),
        ]),
        arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN).')),
        ]),
        uris: v.intersect([MapOfStringToStringSchema, v.pipe(v.any(), v.description('The URIs.'))]),
        tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags.'))]),
        additionalAuthenticationProviders: v.intersect([
          AdditionalAuthenticationProvidersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
            ),
          ),
        ]),
        xrayEnabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A flag indicating whether to use X-Ray tracing for this <code>GraphqlApi</code>.',
            ),
          ),
        ]),
        wafWebAclArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the WAF access control list (ACL) associated with this <code>GraphqlApi</code>, if one exists.',
            ),
          ),
        ]),
        lambdaAuthorizerConfig: v.intersect([
          LambdaAuthorizerConfigSchema,
          v.pipe(v.any(), v.description('Configuration for Lambda function authorization.')),
        ]),
        dns: v.intersect([
          MapOfStringToStringSchema,
          v.pipe(v.any(), v.description('The DNS records for the API.')),
        ]),
        visibility: v.intersect([
          GraphQLApiVisibilitySchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.',
            ),
          ),
        ]),
        apiType: v.intersect([
          GraphQLApiTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).',
            ),
          ),
        ]),
        mergedApiExecutionRoleArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
            ),
          ),
        ]),
        owner: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The account owner of the GraphQL API.')),
        ]),
        ownerContact: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a GraphQL API.'),
  ),
  v.metadata({ ref: 'GraphqlApi' }),
)

export type GraphqlApi = v.InferOutput<typeof GraphqlApiSchema>

export const CreateGraphqlApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      graphqlApi: v.intersect([
        GraphqlApiSchema,
        v.pipe(v.any(), v.description('The <code>GraphqlApi</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateGraphqlApiResponse' }),
)

export type CreateGraphqlApiResponse = v.InferOutput<typeof CreateGraphqlApiResponseSchema>

export const ApiLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApiLimitExceededException' }),
)

export type ApiLimitExceededException = v.InferOutput<typeof ApiLimitExceededExceptionSchema>

export const ResolverKindSchema = v.pipe(
  v.picklist(['UNIT', 'PIPELINE']),
  v.metadata({ ref: 'ResolverKind' }),
)

export type ResolverKind = v.InferOutput<typeof ResolverKindSchema>

export const FunctionsIdsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'FunctionsIds' }))

export type FunctionsIds = v.InferOutput<typeof FunctionsIdsSchema>

export const PipelineConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        functions: v.intersect([
          FunctionsIdsSchema,
          v.pipe(v.any(), v.description('A list of <code>Function</code> objects.')),
        ]),
      }),
    ),
    v.description('The pipeline configuration for a resolver of kind <code>PIPELINE</code>.'),
  ),
  v.metadata({ ref: 'PipelineConfig' }),
)

export type PipelineConfig = v.InferOutput<typeof PipelineConfigSchema>

export const CachingKeysSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'CachingKeys' }))

export type CachingKeys = v.InferOutput<typeof CachingKeysSchema>

export const CachingConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ttl: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The TTL in seconds for a resolver that has caching activated.</p> <p>Valid values are 1–3,600 seconds.</p>',
          ),
        ),
      ]),
      cachingKeys: v.optional(
        v.intersect([
          CachingKeysSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The caching keys for a resolver that has caching activated.</p> <p>Valid values are entries from the <code>$context.arguments</code>, <code>$context.source</code>, and <code>$context.identity</code> maps.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('The caching configuration for a resolver that has caching activated.'),
  ),
  v.metadata({ ref: 'CachingConfig' }),
)

export type CachingConfig = v.InferOutput<typeof CachingConfigSchema>

export const ResolverSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        typeName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The resolver type name.')),
        ]),
        fieldName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The resolver field name.')),
        ]),
        dataSourceName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The resolver data source name.')),
        ]),
        resolverArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The resolver Amazon Resource Name (ARN).')),
        ]),
        requestMappingTemplate: v.intersect([
          MappingTemplateSchema,
          v.pipe(v.any(), v.description('The request mapping template.')),
        ]),
        responseMappingTemplate: v.intersect([
          MappingTemplateSchema,
          v.pipe(v.any(), v.description('The response mapping template.')),
        ]),
        kind: v.intersect([
          ResolverKindSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
            ),
          ),
        ]),
        pipelineConfig: v.intersect([
          PipelineConfigSchema,
          v.pipe(v.any(), v.description('The <code>PipelineConfig</code>.')),
        ]),
        syncConfig: v.intersect([
          SyncConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>SyncConfig</code> for a resolver attached to a versioned data source.',
            ),
          ),
        ]),
        cachingConfig: v.intersect([
          CachingConfigSchema,
          v.pipe(v.any(), v.description('The caching configuration for the resolver.')),
        ]),
        maxBatchSize: v.intersect([
          MaxBatchSizeSchema,
          v.pipe(v.any(), v.description('The maximum batching size for a resolver.')),
        ]),
        runtime: AppSyncRuntimeSchema,
        code: v.intersect([
          CodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a resolver.'),
  ),
  v.metadata({ ref: 'Resolver' }),
)

export type Resolver = v.InferOutput<typeof ResolverSchema>

export const CreateResolverResponseSchema = v.pipe(
  v.partial(
    v.object({
      resolver: v.intersect([
        ResolverSchema,
        v.pipe(v.any(), v.description('The <code>Resolver</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResolverResponse' }),
)

export type CreateResolverResponse = v.InferOutput<typeof CreateResolverResponseSchema>

export const TypeDefinitionFormatSchema = v.pipe(
  v.picklist(['SDL', 'JSON']),
  v.metadata({ ref: 'TypeDefinitionFormat' }),
)

export type TypeDefinitionFormat = v.InferOutput<typeof TypeDefinitionFormatSchema>

export const TypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([ResourceNameSchema, v.pipe(v.any(), v.description('The type name.'))]),
        description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The type description.')),
        ]),
        arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The type Amazon Resource Name (ARN).')),
        ]),
        definition: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The type definition.')),
        ]),
        format: v.intersect([
          TypeDefinitionFormatSchema,
          v.pipe(v.any(), v.description('The type format: SDL or JSON.')),
        ]),
      }),
    ),
    v.description('Describes a type.'),
  ),
  v.metadata({ ref: 'Type' }),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const CreateTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        TypeSchema,
        v.pipe(v.any(), v.description('The <code>Type</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTypeResponse' }),
)

export type CreateTypeResponse = v.InferOutput<typeof CreateTypeResponseSchema>

export const DeleteApiCacheResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the output of a <code>DeleteApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteApiCacheResponse' }),
)

export type DeleteApiCacheResponse = v.InferOutput<typeof DeleteApiCacheResponseSchema>

export const DeleteApiKeyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApiKeyResponse' }),
)

export type DeleteApiKeyResponse = v.InferOutput<typeof DeleteApiKeyResponseSchema>

export const DeleteDataSourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDataSourceResponse' }),
)

export type DeleteDataSourceResponse = v.InferOutput<typeof DeleteDataSourceResponseSchema>

export const DeleteDomainNameResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDomainNameResponse' }),
)

export type DeleteDomainNameResponse = v.InferOutput<typeof DeleteDomainNameResponseSchema>

export const DeleteFunctionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionResponse' }),
)

export type DeleteFunctionResponse = v.InferOutput<typeof DeleteFunctionResponseSchema>

export const DeleteGraphqlApiResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteGraphqlApiResponse' }),
)

export type DeleteGraphqlApiResponse = v.InferOutput<typeof DeleteGraphqlApiResponseSchema>

export const DeleteResolverResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResolverResponse' }),
)

export type DeleteResolverResponse = v.InferOutput<typeof DeleteResolverResponseSchema>

export const DeleteTypeResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTypeResponse' }),
)

export type DeleteTypeResponse = v.InferOutput<typeof DeleteTypeResponseSchema>

export const DisassociateApiResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateApiResponse' }),
)

export type DisassociateApiResponse = v.InferOutput<typeof DisassociateApiResponseSchema>

export const DisassociateMergedGraphqlApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociationStatus: v.intersect([
        SourceApiAssociationStatusSchema,
        v.pipe(v.any(), v.description('The state of the source API association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateMergedGraphqlApiResponse' }),
)

export type DisassociateMergedGraphqlApiResponse = v.InferOutput<
  typeof DisassociateMergedGraphqlApiResponseSchema
>

export const DisassociateSourceGraphqlApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociationStatus: v.intersect([
        SourceApiAssociationStatusSchema,
        v.pipe(v.any(), v.description('The state of the source API association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateSourceGraphqlApiResponse' }),
)

export type DisassociateSourceGraphqlApiResponse = v.InferOutput<
  typeof DisassociateSourceGraphqlApiResponseSchema
>

export const EvaluationResultSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(0), v.maxCodePoints(65536)),
  v.metadata({ ref: 'EvaluationResult' }),
)

export type EvaluationResult = v.InferOutput<typeof EvaluationResultSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const CodeErrorLineSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CodeErrorLine' }),
)

export type CodeErrorLine = v.InferOutput<typeof CodeErrorLineSchema>

export const CodeErrorColumnSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CodeErrorColumn' }),
)

export type CodeErrorColumn = v.InferOutput<typeof CodeErrorColumnSchema>

export const CodeErrorSpanSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CodeErrorSpan' }),
)

export type CodeErrorSpan = v.InferOutput<typeof CodeErrorSpanSchema>

export const CodeErrorLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        line: v.intersect([
          CodeErrorLineSchema,
          v.pipe(
            v.any(),
            v.description('The line number in the code. Defaults to <code>0</code> if unknown.'),
          ),
        ]),
        column: v.intersect([
          CodeErrorColumnSchema,
          v.pipe(
            v.any(),
            v.description('The column number in the code. Defaults to <code>0</code> if unknown.'),
          ),
        ]),
        span: v.intersect([
          CodeErrorSpanSchema,
          v.pipe(
            v.any(),
            v.description('The span/length of the error. Defaults to <code>-1</code> if unknown.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the location of the error in a code sample.'),
  ),
  v.metadata({ ref: 'CodeErrorLocation' }),
)

export type CodeErrorLocation = v.InferOutput<typeof CodeErrorLocationSchema>

export const CodeErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorType: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of code error. </p> <p>Examples include, but aren't limited to: <code>LINT_ERROR</code>, <code>PARSER_ERROR</code>.</p>",
            ),
          ),
        ]),
        value: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A user presentable error.</p> <p>Examples include, but aren't limited to: <code>Parsing error: Unterminated string literal</code>.</p>",
            ),
          ),
        ]),
        location: v.intersect([
          CodeErrorLocationSchema,
          v.pipe(
            v.any(),
            v.description('The line, column, and span location of the error in the code.'),
          ),
        ]),
      }),
    ),
    v.description('Describes an AppSync error.'),
  ),
  v.metadata({ ref: 'CodeError' }),
)

export type CodeError = v.InferOutput<typeof CodeErrorSchema>

export const CodeErrorsSchema = v.pipe(v.array(CodeErrorSchema), v.metadata({ ref: 'CodeErrors' }))

export type CodeErrors = v.InferOutput<typeof CodeErrorsSchema>

export const EvaluateCodeErrorDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('The error payload.')),
        ]),
        codeErrors: v.intersect([
          CodeErrorsSchema,
          v.pipe(v.any(), v.description('Contains the list of <code>CodeError</code> objects.')),
        ]),
      }),
    ),
    v.description('Contains the list of errors from a code evaluation response.'),
  ),
  v.metadata({ ref: 'EvaluateCodeErrorDetail' }),
)

export type EvaluateCodeErrorDetail = v.InferOutput<typeof EvaluateCodeErrorDetailSchema>

export const LogsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Logs' }))

export type Logs = v.InferOutput<typeof LogsSchema>

export const EvaluateCodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      evaluationResult: v.intersect([
        EvaluationResultSchema,
        v.pipe(v.any(), v.description('The result of the evaluation operation.')),
      ]),
      error: v.intersect([
        EvaluateCodeErrorDetailSchema,
        v.pipe(v.any(), v.description('Contains the payload of the response error.')),
      ]),
      logs: v.intersect([
        LogsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of logs that were generated by calls to <code>util.log.info</code> and <code>util.log.error</code> in the evaluated code.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'EvaluateCodeResponse' }),
)

export type EvaluateCodeResponse = v.InferOutput<typeof EvaluateCodeResponseSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('The error payload.')),
        ]),
      }),
    ),
    v.description(
      'Contains the list of errors generated. When using JavaScript, this will apply to the request or response function evaluation.',
    ),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const EvaluateMappingTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      evaluationResult: v.intersect([
        EvaluationResultSchema,
        v.pipe(
          v.any(),
          v.description('The mapping template; this can be a request or response template.'),
        ),
      ]),
      error: v.intersect([
        ErrorDetailSchema,
        v.pipe(v.any(), v.description('The <code>ErrorDetail</code> object.')),
      ]),
      logs: v.intersect([
        LogsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of logs that were generated by calls to <code>util.log.info</code> and <code>util.log.error</code> in the evaluated code.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'EvaluateMappingTemplateResponse' }),
)

export type EvaluateMappingTemplateResponse = v.InferOutput<
  typeof EvaluateMappingTemplateResponseSchema
>

export const FlushApiCacheResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the output of a <code>FlushApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'FlushApiCacheResponse' }),
)

export type FlushApiCacheResponse = v.InferOutput<typeof FlushApiCacheResponseSchema>

export const GetApiAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiAssociation: v.intersect([
        ApiAssociationSchema,
        v.pipe(v.any(), v.description('The <code>ApiAssociation</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetApiAssociationResponse' }),
)

export type GetApiAssociationResponse = v.InferOutput<typeof GetApiAssociationResponseSchema>

export const GetApiCacheResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCache: v.intersect([
          ApiCacheSchema,
          v.pipe(v.any(), v.description('The <code>ApiCache</code> object.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>GetApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'GetApiCacheResponse' }),
)

export type GetApiCacheResponse = v.InferOutput<typeof GetApiCacheResponseSchema>

export const GetDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('The <code>DataSource</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataSourceResponse' }),
)

export type GetDataSourceResponse = v.InferOutput<typeof GetDataSourceResponseSchema>

export const GetDomainNameResponseSchema = v.pipe(
  v.partial(
    v.object({
      domainNameConfig: v.intersect([
        DomainNameConfigSchema,
        v.pipe(v.any(), v.description('The configuration for the <code>DomainName</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDomainNameResponse' }),
)

export type GetDomainNameResponse = v.InferOutput<typeof GetDomainNameResponseSchema>

export const GetFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      functionConfiguration: v.intersect([
        FunctionConfigurationSchema,
        v.pipe(v.any(), v.description('The <code>Function</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFunctionResponse' }),
)

export type GetFunctionResponse = v.InferOutput<typeof GetFunctionResponseSchema>

export const GetGraphqlApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      graphqlApi: v.intersect([
        GraphqlApiSchema,
        v.pipe(v.any(), v.description('The <code>GraphqlApi</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetGraphqlApiResponse' }),
)

export type GetGraphqlApiResponse = v.InferOutput<typeof GetGraphqlApiResponseSchema>

export const BlobSchema = v.pipe(v.string(), v.metadata({ ref: 'Blob' }))

export type Blob = v.InferOutput<typeof BlobSchema>

export const GetIntrospectionSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      schema: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The schema, in GraphQL Schema Definition Language (SDL) format.</p> <p>For more information, see the <a href="http://graphql.org/learn/schema/">GraphQL SDL documentation</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetIntrospectionSchemaResponse' }),
)

export type GetIntrospectionSchemaResponse = v.InferOutput<
  typeof GetIntrospectionSchemaResponseSchema
>

export const GraphQLSchemaExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GraphQLSchemaException' }),
)

export type GraphQLSchemaException = v.InferOutput<typeof GraphQLSchemaExceptionSchema>

export const GetResolverResponseSchema = v.pipe(
  v.partial(
    v.object({
      resolver: v.intersect([
        ResolverSchema,
        v.pipe(v.any(), v.description('The <code>Resolver</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResolverResponse' }),
)

export type GetResolverResponse = v.InferOutput<typeof GetResolverResponseSchema>

export const SchemaStatusSchema = v.pipe(
  v.picklist(['PROCESSING', 'ACTIVE', 'DELETING', 'FAILED', 'SUCCESS', 'NOT_APPLICABLE']),
  v.metadata({ ref: 'SchemaStatus' }),
)

export type SchemaStatus = v.InferOutput<typeof SchemaStatusSchema>

export const GetSchemaCreationStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        SchemaStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of the schema (PROCESSING, FAILED, SUCCESS, or NOT_APPLICABLE). When the schema is in the ACTIVE state, you can add data.',
          ),
        ),
      ]),
      details: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Detailed information about the status of the schema creation operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSchemaCreationStatusResponse' }),
)

export type GetSchemaCreationStatusResponse = v.InferOutput<
  typeof GetSchemaCreationStatusResponseSchema
>

export const GetSourceApiAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociation: v.intersect([
        SourceApiAssociationSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociation</code> object data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSourceApiAssociationResponse' }),
)

export type GetSourceApiAssociationResponse = v.InferOutput<
  typeof GetSourceApiAssociationResponseSchema
>

export const GetTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        TypeSchema,
        v.pipe(v.any(), v.description('The <code>Type</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTypeResponse' }),
)

export type GetTypeResponse = v.InferOutput<typeof GetTypeResponseSchema>

export const ApiKeysSchema = v.pipe(v.array(ApiKeySchema), v.metadata({ ref: 'ApiKeys' }))

export type ApiKeys = v.InferOutput<typeof ApiKeysSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\\S]+/), v.minCodePoints(1), v.maxCodePoints(65536)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListApiKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiKeys: v.intersect([
        ApiKeysSchema,
        v.pipe(v.any(), v.description('The <code>ApiKey</code> objects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApiKeysResponse' }),
)

export type ListApiKeysResponse = v.InferOutput<typeof ListApiKeysResponseSchema>

export const DataSourcesSchema = v.pipe(
  v.array(DataSourceSchema),
  v.metadata({ ref: 'DataSources' }),
)

export type DataSources = v.InferOutput<typeof DataSourcesSchema>

export const ListDataSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataSources: v.intersect([
        DataSourcesSchema,
        v.pipe(v.any(), v.description('The <code>DataSource</code> objects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDataSourcesResponse' }),
)

export type ListDataSourcesResponse = v.InferOutput<typeof ListDataSourcesResponseSchema>

export const DomainNameConfigsSchema = v.pipe(
  v.array(DomainNameConfigSchema),
  v.metadata({ ref: 'DomainNameConfigs' }),
)

export type DomainNameConfigs = v.InferOutput<typeof DomainNameConfigsSchema>

export const ListDomainNamesResponseSchema = v.pipe(
  v.partial(
    v.object({
      domainNameConfigs: v.intersect([
        DomainNameConfigsSchema,
        v.pipe(v.any(), v.description('Lists configurations for multiple domain names.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDomainNamesResponse' }),
)

export type ListDomainNamesResponse = v.InferOutput<typeof ListDomainNamesResponseSchema>

export const FunctionsSchema = v.pipe(
  v.array(FunctionConfigurationSchema),
  v.metadata({ ref: 'Functions' }),
)

export type Functions = v.InferOutput<typeof FunctionsSchema>

export const ListFunctionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      functions: v.intersect([
        FunctionsSchema,
        v.pipe(v.any(), v.description('A list of <code>Function</code> objects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFunctionsResponse' }),
)

export type ListFunctionsResponse = v.InferOutput<typeof ListFunctionsResponseSchema>

export const GraphqlApisSchema = v.pipe(
  v.array(GraphqlApiSchema),
  v.metadata({ ref: 'GraphqlApis' }),
)

export type GraphqlApis = v.InferOutput<typeof GraphqlApisSchema>

export const ListGraphqlApisResponseSchema = v.pipe(
  v.partial(
    v.object({
      graphqlApis: v.intersect([
        GraphqlApisSchema,
        v.pipe(v.any(), v.description('The <code>GraphqlApi</code> objects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListGraphqlApisResponse' }),
)

export type ListGraphqlApisResponse = v.InferOutput<typeof ListGraphqlApisResponseSchema>

export const ResolversSchema = v.pipe(v.array(ResolverSchema), v.metadata({ ref: 'Resolvers' }))

export type Resolvers = v.InferOutput<typeof ResolversSchema>

export const ListResolversResponseSchema = v.pipe(
  v.partial(
    v.object({
      resolvers: v.intersect([
        ResolversSchema,
        v.pipe(v.any(), v.description('The <code>Resolver</code> objects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResolversResponse' }),
)

export type ListResolversResponse = v.InferOutput<typeof ListResolversResponseSchema>

export const ListResolversByFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      resolvers: v.intersect([
        ResolversSchema,
        v.pipe(v.any(), v.description('The list of resolvers.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that you can use to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResolversByFunctionResponse' }),
)

export type ListResolversByFunctionResponse = v.InferOutput<
  typeof ListResolversByFunctionResponseSchema
>

export const SourceApiAssociationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        associationId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID generated by the AppSync service for the source API association.',
            ),
          ),
        ]),
        associationArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the source API association.'),
          ),
        ]),
        sourceApiId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the AppSync source API.')),
        ]),
        sourceApiArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the AppSync Source API.'),
          ),
        ]),
        mergedApiId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the AppSync Merged API.')),
        ]),
        mergedApiArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the AppSync Merged API.'),
          ),
        ]),
        description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description field.')),
        ]),
      }),
    ),
    v.description('Describes the ARNs and IDs of associations, Merged APIs, and source APIs.'),
  ),
  v.metadata({ ref: 'SourceApiAssociationSummary' }),
)

export type SourceApiAssociationSummary = v.InferOutput<typeof SourceApiAssociationSummarySchema>

export const SourceApiAssociationSummaryListSchema = v.pipe(
  v.array(SourceApiAssociationSummarySchema),
  v.metadata({ ref: 'SourceApiAssociationSummaryList' }),
)

export type SourceApiAssociationSummaryList = v.InferOutput<
  typeof SourceApiAssociationSummaryListSchema
>

export const ListSourceApiAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociationSummaries: v.intersect([
        SourceApiAssociationSummaryListSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociationSummary</code> object data.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSourceApiAssociationsResponse' }),
)

export type ListSourceApiAssociationsResponse = v.InferOutput<
  typeof ListSourceApiAssociationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('A <code>TagMap</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TypeListSchema = v.pipe(v.array(TypeSchema), v.metadata({ ref: 'TypeList' }))

export type TypeList = v.InferOutput<typeof TypeListSchema>

export const ListTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      types: v.intersect([
        TypeListSchema,
        v.pipe(v.any(), v.description('The <code>Type</code> objects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier to pass in the next request to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTypesResponse' }),
)

export type ListTypesResponse = v.InferOutput<typeof ListTypesResponseSchema>

export const ListTypesByAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      types: v.intersect([
        TypeListSchema,
        v.pipe(v.any(), v.description('The <code>Type</code> objects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which you can use to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTypesByAssociationResponse' }),
)

export type ListTypesByAssociationResponse = v.InferOutput<
  typeof ListTypesByAssociationResponseSchema
>

export const StartSchemaCreationResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        SchemaStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of the schema (PROCESSING, FAILED, SUCCESS, or NOT_APPLICABLE). When the schema is in the ACTIVE state, you can add data.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartSchemaCreationResponse' }),
)

export type StartSchemaCreationResponse = v.InferOutput<typeof StartSchemaCreationResponseSchema>

export const StartSchemaMergeResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociationStatus: v.intersect([
        SourceApiAssociationStatusSchema,
        v.pipe(v.any(), v.description('The state of the source API association.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartSchemaMergeResponse' }),
)

export type StartSchemaMergeResponse = v.InferOutput<typeof StartSchemaMergeResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?!aws:)[ a-zA-Z+-=._:\/]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    v.description('The key for the tag.'),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateApiCacheResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCache: v.intersect([
          ApiCacheSchema,
          v.pipe(v.any(), v.description('The <code>ApiCache</code> object.')),
        ]),
      }),
    ),
    v.description('Represents the output of a <code>UpdateApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateApiCacheResponse' }),
)

export type UpdateApiCacheResponse = v.InferOutput<typeof UpdateApiCacheResponseSchema>

export const UpdateApiKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.intersect([ApiKeySchema, v.pipe(v.any(), v.description('The API key.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdateApiKeyResponse' }),
)

export type UpdateApiKeyResponse = v.InferOutput<typeof UpdateApiKeyResponseSchema>

export const UpdateDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('The updated <code>DataSource</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDataSourceResponse' }),
)

export type UpdateDataSourceResponse = v.InferOutput<typeof UpdateDataSourceResponseSchema>

export const UpdateDomainNameResponseSchema = v.pipe(
  v.partial(
    v.object({
      domainNameConfig: v.intersect([
        DomainNameConfigSchema,
        v.pipe(v.any(), v.description('The configuration for the <code>DomainName</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDomainNameResponse' }),
)

export type UpdateDomainNameResponse = v.InferOutput<typeof UpdateDomainNameResponseSchema>

export const UpdateFunctionResponseSchema = v.pipe(
  v.partial(
    v.object({
      functionConfiguration: v.intersect([
        FunctionConfigurationSchema,
        v.pipe(v.any(), v.description('The <code>Function</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFunctionResponse' }),
)

export type UpdateFunctionResponse = v.InferOutput<typeof UpdateFunctionResponseSchema>

export const UpdateGraphqlApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      graphqlApi: v.intersect([
        GraphqlApiSchema,
        v.pipe(v.any(), v.description('The updated <code>GraphqlApi</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateGraphqlApiResponse' }),
)

export type UpdateGraphqlApiResponse = v.InferOutput<typeof UpdateGraphqlApiResponseSchema>

export const UpdateResolverResponseSchema = v.pipe(
  v.partial(
    v.object({
      resolver: v.intersect([
        ResolverSchema,
        v.pipe(v.any(), v.description('The updated <code>Resolver</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateResolverResponse' }),
)

export type UpdateResolverResponse = v.InferOutput<typeof UpdateResolverResponseSchema>

export const UpdateSourceApiAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      sourceApiAssociation: v.intersect([
        SourceApiAssociationSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociation</code> object data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSourceApiAssociationResponse' }),
)

export type UpdateSourceApiAssociationResponse = v.InferOutput<
  typeof UpdateSourceApiAssociationResponseSchema
>

export const UpdateTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        TypeSchema,
        v.pipe(v.any(), v.description('The updated <code>Type</code> object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTypeResponse' }),
)

export type UpdateTypeResponse = v.InferOutput<typeof UpdateTypeResponseSchema>

export const AssociateApiRequestSchema = v.pipe(
  v.object({
    apiId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The API ID. Private APIs can not be associated with custom domains.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateApiRequest' }),
)

export type AssociateApiRequest = v.InferOutput<typeof AssociateApiRequestSchema>

export const AssociateMergedGraphqlApiRequestSchema = v.pipe(
  v.object({
    mergedApiIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the AppSync Merged API. This is generated by the AppSync service. In most cases, Merged APIs (especially in your account) only require the API ID value or ARN of the merged API. However, Merged APIs in other accounts (cross-account use cases) strictly require the full resource ARN of the merged API.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The description field.'))]),
    ),
    sourceApiAssociationConfig: v.optional(
      v.intersect([
        SourceApiAssociationConfigSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociationConfig</code> object data.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateMergedGraphqlApiRequest' }),
)

export type AssociateMergedGraphqlApiRequest = v.InferOutput<
  typeof AssociateMergedGraphqlApiRequestSchema
>

export const AssociateSourceGraphqlApiRequestSchema = v.pipe(
  v.object({
    sourceApiIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the AppSync Source API. This is generated by the AppSync service. In most cases, source APIs (especially in your account) only require the API ID value or ARN of the source API. However, source APIs from other accounts (cross-account use cases) strictly require the full resource ARN of the source API.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The description field.'))]),
    ),
    sourceApiAssociationConfig: v.optional(
      v.intersect([
        SourceApiAssociationConfigSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociationConfig</code> object data.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateSourceGraphqlApiRequest' }),
)

export type AssociateSourceGraphqlApiRequest = v.InferOutput<
  typeof AssociateSourceGraphqlApiRequestSchema
>

export const BooleanValueSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanValue' }))

export type BooleanValue = v.InferOutput<typeof BooleanValueSchema>

export const ContextSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(2), v.maxCodePoints(28000)),
  v.metadata({ ref: 'Context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const CreateApiCacheRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ttl: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
          ),
        ),
      ]),
      transitEncryptionEnabled: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Transit encryption flag when connecting to cache. You cannot update this setting after creation.',
            ),
          ),
        ]),
      ),
      atRestEncryptionEnabled: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'At-rest encryption flag for cache. You cannot update this setting after creation.',
            ),
          ),
        ]),
      ),
      apiCachingBehavior: v.intersect([
        ApiCachingBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
          ),
        ),
      ]),
      type: v.intersect([
        ApiCacheTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>CreateApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'CreateApiCacheRequest' }),
)

export type CreateApiCacheRequest = v.InferOutput<typeof CreateApiCacheRequestSchema>

export const CreateApiKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the purpose of the API key.')),
      ]),
      expires: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'From the creation time, the time after which the API key expires. The date is represented as seconds since the epoch, rounded down to the nearest hour. The default value for this parameter is 7 days from creation time. For more information, see .',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateApiKeyRequest' }),
)

export type CreateApiKeyRequest = v.InferOutput<typeof CreateApiKeyRequestSchema>

export const CreateDataSourceRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('A user-supplied name for the <code>DataSource</code>.')),
    ]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the <code>DataSource</code>.')),
      ]),
    ),
    type: v.intersect([
      DataSourceTypeSchema,
      v.pipe(v.any(), v.description('The type of the <code>DataSource</code>.')),
    ]),
    serviceRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management (IAM) service role Amazon Resource Name (ARN) for the data source. The system assumes this role when accessing the data source.',
          ),
        ),
      ]),
    ),
    dynamodbConfig: v.optional(
      v.intersect([
        DynamodbDataSourceConfigSchema,
        v.pipe(v.any(), v.description('Amazon DynamoDB settings.')),
      ]),
    ),
    lambdaConfig: v.optional(
      v.intersect([
        LambdaDataSourceConfigSchema,
        v.pipe(v.any(), v.description('Lambda settings.')),
      ]),
    ),
    elasticsearchConfig: v.optional(
      v.intersect([
        ElasticsearchDataSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Amazon OpenSearch Service settings.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>CreateDataSourceRequest$openSearchServiceConfig</a> to create an OpenSearch data source.</p>',
          ),
        ),
      ]),
    ),
    openSearchServiceConfig: v.optional(
      v.intersect([
        OpenSearchServiceDataSourceConfigSchema,
        v.pipe(v.any(), v.description('Amazon OpenSearch Service settings.')),
      ]),
    ),
    httpConfig: v.optional(
      v.intersect([
        HttpDataSourceConfigSchema,
        v.pipe(v.any(), v.description('HTTP endpoint settings.')),
      ]),
    ),
    relationalDatabaseConfig: v.optional(
      v.intersect([
        RelationalDatabaseDataSourceConfigSchema,
        v.pipe(v.any(), v.description('Relational database settings.')),
      ]),
    ),
    eventBridgeConfig: v.optional(
      v.intersect([
        EventBridgeDataSourceConfigSchema,
        v.pipe(v.any(), v.description('Amazon EventBridge settings.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDataSourceRequest' }),
)

export type CreateDataSourceRequest = v.InferOutput<typeof CreateDataSourceRequestSchema>

export const CreateDomainNameRequestSchema = v.pipe(
  v.object({
    domainName: v.intersect([DomainNameSchema, v.pipe(v.any(), v.description('The domain name.'))]),
    certificateArn: v.intersect([
      CertificateArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the certificate. This can be an Certificate Manager (ACM) certificate or an Identity and Access Management (IAM) server certificate.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the <code>DomainName</code>.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDomainNameRequest' }),
)

export type CreateDomainNameRequest = v.InferOutput<typeof CreateDomainNameRequestSchema>

export const CreateFunctionRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>Function</code> name. The function name does not have to be unique.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The <code>Function</code> description.')),
      ]),
    ),
    dataSourceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The <code>Function</code> <code>DataSource</code> name.')),
    ]),
    requestMappingTemplate: v.optional(
      v.intersect([
        MappingTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
          ),
        ),
      ]),
    ),
    responseMappingTemplate: v.optional(
      v.intersect([
        MappingTemplateSchema,
        v.pipe(v.any(), v.description('The <code>Function</code> response mapping template.')),
      ]),
    ),
    functionVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
          ),
        ),
      ]),
    ),
    syncConfig: v.optional(SyncConfigSchema),
    maxBatchSize: v.optional(
      v.intersect([
        MaxBatchSizeSchema,
        v.pipe(v.any(), v.description('The maximum batching size for a resolver.')),
      ]),
    ),
    runtime: v.optional(AppSyncRuntimeSchema),
    code: v.optional(
      v.intersect([
        CodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFunctionRequest' }),
)

export type CreateFunctionRequest = v.InferOutput<typeof CreateFunctionRequestSchema>

export const CreateGraphqlApiRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A user-supplied name for the <code>GraphqlApi</code>.')),
    ]),
    logConfig: v.optional(
      v.intersect([
        LogConfigSchema,
        v.pipe(v.any(), v.description('The Amazon CloudWatch Logs configuration.')),
      ]),
    ),
    authenticationType: v.intersect([
      AuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.',
        ),
      ),
    ]),
    userPoolConfig: v.optional(
      v.intersect([
        UserPoolConfigSchema,
        v.pipe(v.any(), v.description('The Amazon Cognito user pool configuration.')),
      ]),
    ),
    openIDConnectConfig: v.optional(
      v.intersect([
        OpenIDConnectConfigSchema,
        v.pipe(v.any(), v.description('The OIDC configuration.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([TagMapSchema, v.pipe(v.any(), v.description('A <code>TagMap</code> object.'))]),
    ),
    additionalAuthenticationProviders: v.optional(
      v.intersect([
        AdditionalAuthenticationProvidersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
          ),
        ),
      ]),
    ),
    xrayEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
          ),
        ),
      ]),
    ),
    lambdaAuthorizerConfig: v.optional(
      v.intersect([
        LambdaAuthorizerConfigSchema,
        v.pipe(v.any(), v.description('Configuration for Lambda function authorization.')),
      ]),
    ),
    visibility: v.optional(
      v.intersect([
        GraphQLApiVisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.',
          ),
        ),
      ]),
    ),
    apiType: v.optional(
      v.intersect([
        GraphQLApiTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).',
          ),
        ),
      ]),
    ),
    mergedApiExecutionRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
          ),
        ),
      ]),
    ),
    ownerContact: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateGraphqlApiRequest' }),
)

export type CreateGraphqlApiRequest = v.InferOutput<typeof CreateGraphqlApiRequestSchema>

export const CreateResolverRequestSchema = v.pipe(
  v.object({
    fieldName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the field to attach the resolver to.')),
    ]),
    dataSourceName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the data source for which the resolver is being created.'),
        ),
      ]),
    ),
    requestMappingTemplate: v.optional(
      v.intersect([
        MappingTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The mapping template to use for requests.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
          ),
        ),
      ]),
    ),
    responseMappingTemplate: v.optional(
      v.intersect([
        MappingTemplateSchema,
        v.pipe(
          v.any(),
          v.description('The mapping template to use for responses from the data source.'),
        ),
      ]),
    ),
    kind: v.optional(
      v.intersect([
        ResolverKindSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    pipelineConfig: v.optional(
      v.intersect([
        PipelineConfigSchema,
        v.pipe(v.any(), v.description('The <code>PipelineConfig</code>.')),
      ]),
    ),
    syncConfig: v.optional(
      v.intersect([
        SyncConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>SyncConfig</code> for a resolver attached to a versioned data source.',
          ),
        ),
      ]),
    ),
    cachingConfig: v.optional(
      v.intersect([
        CachingConfigSchema,
        v.pipe(v.any(), v.description('The caching configuration for the resolver.')),
      ]),
    ),
    maxBatchSize: v.optional(
      v.intersect([
        MaxBatchSizeSchema,
        v.pipe(v.any(), v.description('The maximum batching size for a resolver.')),
      ]),
    ),
    runtime: v.optional(AppSyncRuntimeSchema),
    code: v.optional(
      v.intersect([
        CodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateResolverRequest' }),
)

export type CreateResolverRequest = v.InferOutput<typeof CreateResolverRequestSchema>

export const CreateTypeRequestSchema = v.pipe(
  v.object({
    definition: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type definition, in GraphQL Schema Definition Language (SDL) format.</p> <p>For more information, see the <a href="http://graphql.org/learn/schema/">GraphQL SDL documentation</a>.</p>',
        ),
      ),
    ]),
    format: v.intersect([
      TypeDefinitionFormatSchema,
      v.pipe(v.any(), v.description('The type format: SDL or JSON.')),
    ]),
  }),
  v.metadata({ ref: 'CreateTypeRequest' }),
)

export type CreateTypeRequest = v.InferOutput<typeof CreateTypeRequestSchema>

export const DeleteApiCacheRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a <code>DeleteApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteApiCacheRequest' }),
)

export type DeleteApiCacheRequest = v.InferOutput<typeof DeleteApiCacheRequestSchema>

export const DeleteApiKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApiKeyRequest' }),
)

export type DeleteApiKeyRequest = v.InferOutput<typeof DeleteApiKeyRequestSchema>

export const DeleteDataSourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDataSourceRequest' }),
)

export type DeleteDataSourceRequest = v.InferOutput<typeof DeleteDataSourceRequestSchema>

export const DeleteDomainNameRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDomainNameRequest' }),
)

export type DeleteDomainNameRequest = v.InferOutput<typeof DeleteDomainNameRequestSchema>

export const DeleteFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionRequest' }),
)

export type DeleteFunctionRequest = v.InferOutput<typeof DeleteFunctionRequestSchema>

export const DeleteGraphqlApiRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteGraphqlApiRequest' }),
)

export type DeleteGraphqlApiRequest = v.InferOutput<typeof DeleteGraphqlApiRequestSchema>

export const DeleteResolverRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResolverRequest' }),
)

export type DeleteResolverRequest = v.InferOutput<typeof DeleteResolverRequestSchema>

export const DeleteTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTypeRequest' }),
)

export type DeleteTypeRequest = v.InferOutput<typeof DeleteTypeRequestSchema>

export const DisassociateApiRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateApiRequest' }),
)

export type DisassociateApiRequest = v.InferOutput<typeof DisassociateApiRequestSchema>

export const DisassociateMergedGraphqlApiRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateMergedGraphqlApiRequest' }),
)

export type DisassociateMergedGraphqlApiRequest = v.InferOutput<
  typeof DisassociateMergedGraphqlApiRequestSchema
>

export const DisassociateSourceGraphqlApiRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateSourceGraphqlApiRequest' }),
)

export type DisassociateSourceGraphqlApiRequest = v.InferOutput<
  typeof DisassociateSourceGraphqlApiRequestSchema
>

export const EvaluateCodeRequestSchema = v.pipe(
  v.object({
    runtime: v.intersect([
      AppSyncRuntimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The runtime to be used when evaluating the code. Currently, only the <code>APPSYNC_JS</code> runtime is supported.',
        ),
      ),
    ]),
    code: v.intersect([
      CodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The code definition to be evaluated. Note that <code>code</code> and <code>runtime</code> are both required for this action. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
        ),
      ),
    ]),
    context: v.intersect([
      ContextSchema,
      v.pipe(
        v.any(),
        v.description(
          'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
        ),
      ),
    ]),
    function: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The function within the code to be evaluated. If provided, the valid values are <code>request</code> and <code>response</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'EvaluateCodeRequest' }),
)

export type EvaluateCodeRequest = v.InferOutput<typeof EvaluateCodeRequestSchema>

export const TemplateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(2), v.maxCodePoints(65536)),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const EvaluateMappingTemplateRequestSchema = v.pipe(
  v.object({
    template: v.intersect([
      TemplateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The mapping template; this can be a request or response template. A <code>template</code> is required for this action.',
        ),
      ),
    ]),
    context: v.intersect([
      ContextSchema,
      v.pipe(
        v.any(),
        v.description(
          'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'EvaluateMappingTemplateRequest' }),
)

export type EvaluateMappingTemplateRequest = v.InferOutput<
  typeof EvaluateMappingTemplateRequestSchema
>

export const FlushApiCacheRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a <code>FlushApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'FlushApiCacheRequest' }),
)

export type FlushApiCacheRequest = v.InferOutput<typeof FlushApiCacheRequestSchema>

export const GetApiAssociationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetApiAssociationRequest' }),
)

export type GetApiAssociationRequest = v.InferOutput<typeof GetApiAssociationRequestSchema>

export const GetApiCacheRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a <code>GetApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'GetApiCacheRequest' }),
)

export type GetApiCacheRequest = v.InferOutput<typeof GetApiCacheRequestSchema>

export const GetDataSourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDataSourceRequest' }),
)

export type GetDataSourceRequest = v.InferOutput<typeof GetDataSourceRequestSchema>

export const GetDomainNameRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDomainNameRequest' }),
)

export type GetDomainNameRequest = v.InferOutput<typeof GetDomainNameRequestSchema>

export const GetFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionRequest' }),
)

export type GetFunctionRequest = v.InferOutput<typeof GetFunctionRequestSchema>

export const GetGraphqlApiRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetGraphqlApiRequest' }),
)

export type GetGraphqlApiRequest = v.InferOutput<typeof GetGraphqlApiRequestSchema>

export const OutputTypeSchema = v.pipe(
  v.picklist(['SDL', 'JSON']),
  v.metadata({ ref: 'OutputType' }),
)

export type OutputType = v.InferOutput<typeof OutputTypeSchema>

export const GetIntrospectionSchemaRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetIntrospectionSchemaRequest' }),
)

export type GetIntrospectionSchemaRequest = v.InferOutput<
  typeof GetIntrospectionSchemaRequestSchema
>

export const GetResolverRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResolverRequest' }),
)

export type GetResolverRequest = v.InferOutput<typeof GetResolverRequestSchema>

export const GetSchemaCreationStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSchemaCreationStatusRequest' }),
)

export type GetSchemaCreationStatusRequest = v.InferOutput<
  typeof GetSchemaCreationStatusRequestSchema
>

export const GetSourceApiAssociationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSourceApiAssociationRequest' }),
)

export type GetSourceApiAssociationRequest = v.InferOutput<
  typeof GetSourceApiAssociationRequestSchema
>

export const GetTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTypeRequest' }),
)

export type GetTypeRequest = v.InferOutput<typeof GetTypeRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(25)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListApiKeysRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListApiKeysRequest' }),
)

export type ListApiKeysRequest = v.InferOutput<typeof ListApiKeysRequestSchema>

export const ListDataSourcesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDataSourcesRequest' }),
)

export type ListDataSourcesRequest = v.InferOutput<typeof ListDataSourcesRequestSchema>

export const ListDomainNamesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDomainNamesRequest' }),
)

export type ListDomainNamesRequest = v.InferOutput<typeof ListDomainNamesRequestSchema>

export const ListFunctionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionsRequest' }),
)

export type ListFunctionsRequest = v.InferOutput<typeof ListFunctionsRequestSchema>

export const OwnershipSchema = v.pipe(
  v.picklist(['CURRENT_ACCOUNT', 'OTHER_ACCOUNTS']),
  v.metadata({ ref: 'Ownership' }),
)

export type Ownership = v.InferOutput<typeof OwnershipSchema>

export const ListGraphqlApisRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListGraphqlApisRequest' }),
)

export type ListGraphqlApisRequest = v.InferOutput<typeof ListGraphqlApisRequestSchema>

export const ListResolversByFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListResolversByFunctionRequest' }),
)

export type ListResolversByFunctionRequest = v.InferOutput<
  typeof ListResolversByFunctionRequestSchema
>

export const ListResolversRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListResolversRequest' }),
)

export type ListResolversRequest = v.InferOutput<typeof ListResolversRequestSchema>

export const ListSourceApiAssociationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSourceApiAssociationsRequest' }),
)

export type ListSourceApiAssociationsRequest = v.InferOutput<
  typeof ListSourceApiAssociationsRequestSchema
>

export const ResourceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:appsync:[A-Za-z0-9_\/.-]{0,63}:\d{12}:apis\/[0-9A-Za-z_-]{26}$/),
    v.minCodePoints(70),
    v.maxCodePoints(75),
  ),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTypesByAssociationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTypesByAssociationRequest' }),
)

export type ListTypesByAssociationRequest = v.InferOutput<
  typeof ListTypesByAssociationRequestSchema
>

export const ListTypesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTypesRequest' }),
)

export type ListTypesRequest = v.InferOutput<typeof ListTypesRequestSchema>

export const StartSchemaCreationRequestSchema = v.pipe(
  v.object({
    definition: v.intersect([
      BlobSchema,
      v.pipe(v.any(), v.description('The schema definition, in GraphQL schema language format.')),
    ]),
  }),
  v.metadata({ ref: 'StartSchemaCreationRequest' }),
)

export type StartSchemaCreationRequest = v.InferOutput<typeof StartSchemaCreationRequestSchema>

export const StartSchemaMergeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartSchemaMergeRequest' }),
)

export type StartSchemaMergeRequest = v.InferOutput<typeof StartSchemaMergeRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('A <code>TagMap</code> object.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApiCacheRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ttl: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
          ),
        ),
      ]),
      apiCachingBehavior: v.intersect([
        ApiCachingBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
          ),
        ),
      ]),
      type: v.intersect([
        ApiCacheTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a <code>UpdateApiCache</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateApiCacheRequest' }),
)

export type UpdateApiCacheRequest = v.InferOutput<typeof UpdateApiCacheRequestSchema>

export const UpdateApiKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the purpose of the API key.')),
      ]),
      expires: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'From the update time, the time after which the API key expires. The date is represented as seconds since the epoch. For more information, see .',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateApiKeyRequest' }),
)

export type UpdateApiKeyRequest = v.InferOutput<typeof UpdateApiKeyRequestSchema>

export const UpdateDataSourceRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The new description for the data source.')),
      ]),
    ),
    type: v.intersect([
      DataSourceTypeSchema,
      v.pipe(v.any(), v.description('The new data source type.')),
    ]),
    serviceRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The new service role Amazon Resource Name (ARN) for the data source.'),
        ),
      ]),
    ),
    dynamodbConfig: v.optional(
      v.intersect([
        DynamodbDataSourceConfigSchema,
        v.pipe(v.any(), v.description('The new Amazon DynamoDB configuration.')),
      ]),
    ),
    lambdaConfig: v.optional(
      v.intersect([
        LambdaDataSourceConfigSchema,
        v.pipe(v.any(), v.description('The new Lambda configuration.')),
      ]),
    ),
    elasticsearchConfig: v.optional(
      v.intersect([
        ElasticsearchDataSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new OpenSearch configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. Instead, use <a>UpdateDataSourceRequest$openSearchServiceConfig</a> to update an OpenSearch data source.</p>',
          ),
        ),
      ]),
    ),
    openSearchServiceConfig: v.optional(
      v.intersect([
        OpenSearchServiceDataSourceConfigSchema,
        v.pipe(v.any(), v.description('The new OpenSearch configuration.')),
      ]),
    ),
    httpConfig: v.optional(
      v.intersect([
        HttpDataSourceConfigSchema,
        v.pipe(v.any(), v.description('The new HTTP endpoint configuration.')),
      ]),
    ),
    relationalDatabaseConfig: v.optional(
      v.intersect([
        RelationalDatabaseDataSourceConfigSchema,
        v.pipe(v.any(), v.description('The new relational database configuration.')),
      ]),
    ),
    eventBridgeConfig: v.optional(
      v.intersect([
        EventBridgeDataSourceConfigSchema,
        v.pipe(v.any(), v.description('The new Amazon EventBridge settings.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDataSourceRequest' }),
)

export type UpdateDataSourceRequest = v.InferOutput<typeof UpdateDataSourceRequestSchema>

export const UpdateDomainNameRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the <code>DomainName</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDomainNameRequest' }),
)

export type UpdateDomainNameRequest = v.InferOutput<typeof UpdateDomainNameRequestSchema>

export const UpdateFunctionRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The <code>Function</code> name.')),
    ]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The <code>Function</code> description.')),
      ]),
    ),
    dataSourceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The <code>Function</code> <code>DataSource</code> name.')),
    ]),
    requestMappingTemplate: v.optional(
      v.intersect([
        MappingTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
          ),
        ),
      ]),
    ),
    responseMappingTemplate: v.optional(
      v.intersect([
        MappingTemplateSchema,
        v.pipe(v.any(), v.description('The <code>Function</code> request mapping template.')),
      ]),
    ),
    functionVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
          ),
        ),
      ]),
    ),
    syncConfig: v.optional(SyncConfigSchema),
    maxBatchSize: v.optional(
      v.intersect([
        MaxBatchSizeSchema,
        v.pipe(v.any(), v.description('The maximum batching size for a resolver.')),
      ]),
    ),
    runtime: v.optional(AppSyncRuntimeSchema),
    code: v.optional(
      v.intersect([
        CodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateFunctionRequest' }),
)

export type UpdateFunctionRequest = v.InferOutput<typeof UpdateFunctionRequestSchema>

export const UpdateGraphqlApiRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The new name for the <code>GraphqlApi</code> object.')),
    ]),
    logConfig: v.optional(
      v.intersect([
        LogConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon CloudWatch Logs configuration for the <code>GraphqlApi</code> object.',
          ),
        ),
      ]),
    ),
    authenticationType: v.optional(
      v.intersect([
        AuthenticationTypeSchema,
        v.pipe(
          v.any(),
          v.description('The new authentication type for the <code>GraphqlApi</code> object.'),
        ),
      ]),
    ),
    userPoolConfig: v.optional(
      v.intersect([
        UserPoolConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new Amazon Cognito user pool configuration for the <code>~GraphqlApi</code> object.',
          ),
        ),
      ]),
    ),
    openIDConnectConfig: v.optional(
      v.intersect([
        OpenIDConnectConfigSchema,
        v.pipe(
          v.any(),
          v.description('The OpenID Connect configuration for the <code>GraphqlApi</code> object.'),
        ),
      ]),
    ),
    additionalAuthenticationProviders: v.optional(
      v.intersect([
        AdditionalAuthenticationProvidersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
          ),
        ),
      ]),
    ),
    xrayEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
          ),
        ),
      ]),
    ),
    lambdaAuthorizerConfig: v.optional(
      v.intersect([
        LambdaAuthorizerConfigSchema,
        v.pipe(v.any(), v.description('Configuration for Lambda function authorization.')),
      ]),
    ),
    mergedApiExecutionRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
          ),
        ),
      ]),
    ),
    ownerContact: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateGraphqlApiRequest' }),
)

export type UpdateGraphqlApiRequest = v.InferOutput<typeof UpdateGraphqlApiRequestSchema>

export const UpdateResolverRequestSchema = v.pipe(
  v.partial(
    v.object({
      dataSourceName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The new data source name.')),
      ]),
      requestMappingTemplate: v.intersect([
        MappingTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new request mapping template.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
          ),
        ),
      ]),
      responseMappingTemplate: v.intersect([
        MappingTemplateSchema,
        v.pipe(v.any(), v.description('The new response mapping template.')),
      ]),
      kind: v.intersect([
        ResolverKindSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
          ),
        ),
      ]),
      pipelineConfig: v.intersect([
        PipelineConfigSchema,
        v.pipe(v.any(), v.description('The <code>PipelineConfig</code>.')),
      ]),
      syncConfig: v.intersect([
        SyncConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>SyncConfig</code> for a resolver attached to a versioned data source.',
          ),
        ),
      ]),
      cachingConfig: v.intersect([
        CachingConfigSchema,
        v.pipe(v.any(), v.description('The caching configuration for the resolver.')),
      ]),
      maxBatchSize: v.intersect([
        MaxBatchSizeSchema,
        v.pipe(v.any(), v.description('The maximum batching size for a resolver.')),
      ]),
      runtime: AppSyncRuntimeSchema,
      code: v.intersect([
        CodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateResolverRequest' }),
)

export type UpdateResolverRequest = v.InferOutput<typeof UpdateResolverRequestSchema>

export const UpdateSourceApiAssociationRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description field.')),
      ]),
      sourceApiAssociationConfig: v.intersect([
        SourceApiAssociationConfigSchema,
        v.pipe(v.any(), v.description('The <code>SourceApiAssociationConfig</code> object data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSourceApiAssociationRequest' }),
)

export type UpdateSourceApiAssociationRequest = v.InferOutput<
  typeof UpdateSourceApiAssociationRequestSchema
>

export const UpdateTypeRequestSchema = v.pipe(
  v.object({
    definition: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The new definition.'))]),
    ),
    format: v.intersect([
      TypeDefinitionFormatSchema,
      v.pipe(v.any(), v.description('The new type format: SDL or JSON.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateTypeRequest' }),
)

export type UpdateTypeRequest = v.InferOutput<typeof UpdateTypeRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
