import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociateApiResponseSchema,
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  InternalFailureExceptionSchema,
  NotFoundExceptionSchema,
  AssociateMergedGraphqlApiResponseSchema,
  MergeTypeSchema,
  UnauthorizedExceptionSchema,
  LimitExceededExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AssociateSourceGraphqlApiResponseSchema,
  CreateApiCacheResponseSchema,
  CreateApiKeyResponseSchema,
  ApiKeyLimitExceededExceptionSchema,
  ApiKeyValidityOutOfBoundsExceptionSchema,
  CreateDataSourceResponseSchema,
  StringSchema,
  BooleanSchema,
  DeltaSyncConfigSchema,
  AuthorizationConfigSchema,
  RelationalDatabaseSourceTypeSchema,
  RdsHttpEndpointConfigSchema,
  CreateDomainNameResponseSchema,
  CreateFunctionResponseSchema,
  ConflictHandlerTypeSchema,
  ConflictDetectionTypeSchema,
  LambdaConflictHandlerConfigSchema,
  RuntimeNameSchema,
  CreateGraphqlApiResponseSchema,
  FieldLogLevelSchema,
  DefaultActionSchema,
  LongSchema,
  TagValueSchema,
  AdditionalAuthenticationProviderSchema,
  TTLSchema,
  ApiLimitExceededExceptionSchema,
  CreateResolverResponseSchema,
  FunctionsIdsSchema,
  CachingKeysSchema,
  CreateTypeResponseSchema,
  DeleteApiCacheResponseSchema,
  DeleteApiKeyResponseSchema,
  DeleteDataSourceResponseSchema,
  DeleteDomainNameResponseSchema,
  DeleteFunctionResponseSchema,
  DeleteGraphqlApiResponseSchema,
  DeleteResolverResponseSchema,
  DeleteTypeResponseSchema,
  DisassociateApiResponseSchema,
  DisassociateMergedGraphqlApiResponseSchema,
  DisassociateSourceGraphqlApiResponseSchema,
  EvaluateCodeResponseSchema,
  EvaluateMappingTemplateResponseSchema,
  FlushApiCacheResponseSchema,
  GetApiAssociationResponseSchema,
  GetApiCacheResponseSchema,
  GetDataSourceResponseSchema,
  GetDomainNameResponseSchema,
  GetFunctionResponseSchema,
  GetGraphqlApiResponseSchema,
  GetIntrospectionSchemaResponseSchema,
  GraphQLSchemaExceptionSchema,
  GetResolverResponseSchema,
  GetSchemaCreationStatusResponseSchema,
  GetSourceApiAssociationResponseSchema,
  GetTypeResponseSchema,
  ListApiKeysResponseSchema,
  ListDataSourcesResponseSchema,
  ListDomainNamesResponseSchema,
  ListFunctionsResponseSchema,
  ListGraphqlApisResponseSchema,
  ListResolversResponseSchema,
  ListResolversByFunctionResponseSchema,
  ListSourceApiAssociationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTypesResponseSchema,
  ListTypesByAssociationResponseSchema,
  StartSchemaCreationResponseSchema,
  StartSchemaMergeResponseSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
  UpdateApiCacheResponseSchema,
  UpdateApiKeyResponseSchema,
  UpdateDataSourceResponseSchema,
  UpdateDomainNameResponseSchema,
  UpdateFunctionResponseSchema,
  UpdateGraphqlApiResponseSchema,
  UpdateResolverResponseSchema,
  UpdateSourceApiAssociationResponseSchema,
  UpdateTypeResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/domainnames/:domainName/apiassociation',
    describeRoute({
      operationId: 'GetApiAssociation',
      description: 'Retrieves an <code>ApiAssociation</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApiAssociationResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        domainName: z
          .string()
          .regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/)
          .min(1)
          .max(253),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domainnames/:domainName/apiassociation',
    describeRoute({
      operationId: 'AssociateApi',
      description: 'Maps an endpoint to your custom domain.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(AssociateApiResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        domainName: z
          .string()
          .regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/)
          .min(1)
          .max(253),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        apiId: z
          .string()
          .meta({
            description: 'The API ID. Private APIs can not be associated with custom domains.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domainnames/:domainName/apiassociation',
    describeRoute({
      operationId: 'DisassociateApi',
      description: 'Removes an <code>ApiAssociation</code> object from a custom domain.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DisassociateApiResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        domainName: z
          .string()
          .regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/)
          .min(1)
          .max(253),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations',
    describeRoute({
      operationId: 'AssociateMergedGraphqlApi',
      description:
        "Creates an association between a Merged API and source API using the source API's identifier.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(AssociateMergedGraphqlApiResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ sourceApiIdentifier: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        mergedApiIdentifier: z
          .string()
          .meta({
            description:
              'The identifier of the AppSync Merged API. This is generated by the AppSync service. In most cases, Merged APIs (especially in your account) only require the API ID value or ARN of the merged API. However, Merged APIs in other accounts (cross-account use cases) strictly require the full resource ARN of the merged API.',
          }),
        description: z.string().meta({ description: 'The description field.' }).exactOptional(),
        sourceApiAssociationConfig: z
          .object({
            mergeType: z
              .intersection(
                MergeTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes properties used to specify configurations related to a source API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations',
    describeRoute({
      operationId: 'AssociateSourceGraphqlApi',
      description:
        "Creates an association between a Merged API and source API using the Merged API's identifier.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(AssociateSourceGraphqlApiResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ mergedApiIdentifier: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        sourceApiIdentifier: z
          .string()
          .meta({
            description:
              'The identifier of the AppSync Source API. This is generated by the AppSync service. In most cases, source APIs (especially in your account) only require the API ID value or ARN of the source API. However, source APIs from other accounts (cross-account use cases) strictly require the full resource ARN of the source API.',
          }),
        description: z.string().meta({ description: 'The description field.' }).exactOptional(),
        sourceApiAssociationConfig: z
          .object({
            mergeType: z
              .intersection(
                MergeTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes properties used to specify configurations related to a source API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/ApiCaches',
    describeRoute({
      operationId: 'GetApiCache',
      description: 'Retrieves an <code>ApiCache</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApiCacheResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/ApiCaches',
    describeRoute({
      operationId: 'CreateApiCache',
      description: 'Creates a cache for the GraphQL API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateApiCacheResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ttl: z
          .int()
          .meta({
            description:
              '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
          }),
        transitEncryptionEnabled: z
          .boolean()
          .meta({
            description:
              'Transit encryption flag when connecting to cache. You cannot update this setting after creation.',
          })
          .exactOptional(),
        atRestEncryptionEnabled: z
          .boolean()
          .meta({
            description:
              'At-rest encryption flag for cache. You cannot update this setting after creation.',
          })
          .exactOptional(),
        apiCachingBehavior: z
          .enum(['FULL_REQUEST_CACHING', 'PER_RESOLVER_CACHING'])
          .meta({
            description:
              '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
          }),
        type: z
          .enum([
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
          ])
          .meta({
            description:
              '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId/ApiCaches',
    describeRoute({
      operationId: 'DeleteApiCache',
      description: 'Deletes an <code>ApiCache</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteApiCacheResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/apikeys',
    describeRoute({
      operationId: 'ListApiKeys',
      description:
        "<p>Lists the API keys for a given API.</p> <note> <p>API keys are deleted automatically 60 days after they expire. However, they may still be included in the response until they have actually been deleted. You can safely call <code>DeleteApiKey</code> to manually delete a key before it's automatically deleted.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListApiKeysResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/apikeys',
    describeRoute({
      operationId: 'CreateApiKey',
      description: 'Creates a unique key that you can distribute to clients who invoke your API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateApiKeyResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ApiKeyLimitExceededException',
          content: { 'application/json': { schema: resolver(ApiKeyLimitExceededExceptionSchema) } },
        },
        '487': {
          description: 'ApiKeyValidityOutOfBoundsException',
          content: {
            'application/json': { schema: resolver(ApiKeyValidityOutOfBoundsExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A description of the purpose of the API key.' })
          .exactOptional(),
        expires: z
          .int()
          .meta({
            description:
              'From the creation time, the time after which the API key expires. The date is represented as seconds since the epoch, rounded down to the nearest hour. The default value for this parameter is 7 days from creation time. For more information, see .',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/datasources',
    describeRoute({
      operationId: 'ListDataSources',
      description: 'Lists the data sources for a given API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDataSourcesResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/datasources',
    describeRoute({
      operationId: 'CreateDataSource',
      description: 'Creates a <code>DataSource</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDataSourceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'A user-supplied name for the <code>DataSource</code>.' }),
        description: z
          .string()
          .meta({ description: 'A description of the <code>DataSource</code>.' })
          .exactOptional(),
        type: z
          .enum([
            'AWS_LAMBDA',
            'AMAZON_DYNAMODB',
            'AMAZON_ELASTICSEARCH',
            'NONE',
            'HTTP',
            'RELATIONAL_DATABASE',
            'AMAZON_OPENSEARCH_SERVICE',
            'AMAZON_EVENTBRIDGE',
          ])
          .meta({ description: 'The type of the <code>DataSource</code>.' }),
        serviceRoleArn: z
          .string()
          .meta({
            description:
              'The Identity and Access Management (IAM) service role Amazon Resource Name (ARN) for the data source. The system assumes this role when accessing the data source.',
          })
          .exactOptional(),
        dynamodbConfig: z
          .object({
            tableName: z
              .intersection(StringSchema, z.any().meta({ description: 'The table name.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The Amazon Web Services Region.' }),
              )
              .exactOptional(),
            useCallerCredentials: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to TRUE to use Amazon Cognito credentials with this data source.',
                  }),
              )
              .exactOptional(),
            deltaSyncConfig: z
              .intersection(
                DeltaSyncConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'The <code>DeltaSyncConfig</code> for a versioned data source.',
                  }),
              )
              .exactOptional(),
            versioned: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to TRUE to use Conflict Detection and Resolution with this data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Amazon DynamoDB data source configuration.' })
          .exactOptional(),
        lambdaConfig: z
          .object({
            lambdaFunctionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) for the Lambda function.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Lambda data source configuration.' })
          .exactOptional(),
        elasticsearchConfig: z
          .object({
            endpoint: z
              .intersection(StringSchema, z.any().meta({ description: 'The endpoint.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The Amazon Web Services Region.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes an OpenSearch data source configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>OpenSearchServiceDataSourceConfig</a> to specify an OpenSearch data source.</p>',
          })
          .exactOptional(),
        openSearchServiceConfig: z
          .object({
            endpoint: z
              .intersection(StringSchema, z.any().meta({ description: 'The endpoint.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The Amazon Web Services Region.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an OpenSearch data source configuration.' })
          .exactOptional(),
        httpConfig: z
          .object({
            endpoint: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The HTTP URL endpoint. You can specify either the domain name or IP, and port combination, and the URL scheme must be HTTP or HTTPS. If you don't specify the port, AppSync uses the default port 80 for the HTTP endpoint and port 443 for HTTPS endpoints.",
                  }),
              )
              .exactOptional(),
            authorizationConfig: z
              .intersection(
                AuthorizationConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The authorization configuration in case the HTTP endpoint requires authorization.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an HTTP data source configuration.' })
          .exactOptional(),
        relationalDatabaseConfig: z
          .object({
            relationalDatabaseSourceType: z
              .intersection(
                RelationalDatabaseSourceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Source type for the relational database.</p> <ul> <li> <p> <b>RDS_HTTP_ENDPOINT</b>: The relational database source type is an Amazon Relational Database Service (Amazon RDS) HTTP endpoint.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            rdsHttpEndpointConfig: z
              .intersection(
                RdsHttpEndpointConfigSchema,
                z.any().meta({ description: 'Amazon RDS HTTP endpoint settings.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a relational database data source configuration.' })
          .exactOptional(),
        eventBridgeConfig: z
          .object({
            eventBusArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the event bus. For more information about event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html">Amazon EventBridge event buses</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Amazon EventBridge bus data source configuration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domainnames',
    describeRoute({
      operationId: 'ListDomainNames',
      description: 'Lists multiple custom domain names.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDomainNamesResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domainnames',
    describeRoute({
      operationId: 'CreateDomainName',
      description: 'Creates a custom <code>DomainName</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDomainNameResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        domainName: z
          .string()
          .regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/)
          .min(1)
          .max(253)
          .meta({ description: 'The domain name.' }),
        certificateArn: z
          .string()
          .regex(
            /^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\d{12}:(certificate|server-certificate)\/[0-9A-Za-z_\/-]*$/,
          )
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the certificate. This can be an Certificate Manager (ACM) certificate or an Identity and Access Management (IAM) server certificate.',
          }),
        description: z
          .string()
          .regex(/^.*$/)
          .min(0)
          .max(255)
          .meta({ description: 'A description of the <code>DomainName</code>.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/functions',
    describeRoute({
      operationId: 'ListFunctions',
      description: 'List multiple functions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListFunctionsResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/functions',
    describeRoute({
      operationId: 'CreateFunction',
      description:
        '<p>Creates a <code>Function</code> object.</p> <p>A function is a reusable entity. You can use multiple functions to compose the resolver logic.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateFunctionResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({
            description:
              'The <code>Function</code> name. The function name does not have to be unique.',
          }),
        description: z
          .string()
          .meta({ description: 'The <code>Function</code> description.' })
          .exactOptional(),
        dataSourceName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The <code>Function</code> <code>DataSource</code> name.' }),
        requestMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({
            description:
              'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
          })
          .exactOptional(),
        responseMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({ description: 'The <code>Function</code> response mapping template.' })
          .exactOptional(),
        functionVersion: z
          .string()
          .meta({
            description:
              'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
          })
          .exactOptional(),
        syncConfig: z
          .object({
            conflictHandler: z
              .intersection(
                ConflictHandlerTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
                  }),
              )
              .exactOptional(),
            conflictDetection: z
              .intersection(
                ConflictDetectionTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            lambdaConflictHandlerConfig: z
              .intersection(
                LambdaConflictHandlerConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
          })
          .exactOptional(),
        maxBatchSize: z
          .int()
          .min(0)
          .max(2000)
          .meta({ description: 'The maximum batching size for a resolver.' })
          .exactOptional(),
        runtime: z
          .object({
            name: z
              .intersection(
                RuntimeNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
                  }),
              )
              .exactOptional(),
            runtimeVersion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
          })
          .exactOptional(),
        code: z
          .string()
          .min(1)
          .max(32768)
          .meta({
            description:
              'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis',
    describeRoute({
      operationId: 'ListGraphqlApis',
      description: 'Lists your GraphQL APIs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListGraphqlApisResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
        apiType: z.enum(['GRAPHQL', 'MERGED']).exactOptional(),
        owner: z.enum(['CURRENT_ACCOUNT', 'OTHER_ACCOUNTS']).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis',
    describeRoute({
      operationId: 'CreateGraphqlApi',
      description: 'Creates a <code>GraphqlApi</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateGraphqlApiResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ApiLimitExceededException',
          content: { 'application/json': { schema: resolver(ApiLimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'A user-supplied name for the <code>GraphqlApi</code>.' }),
        logConfig: z
          .object({
            fieldLogLevel: z
              .intersection(
                FieldLogLevelSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>',
                  }),
              )
              .exactOptional(),
            cloudWatchLogsRoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The service role that AppSync assumes to publish to CloudWatch logs in your account.',
                  }),
              )
              .exactOptional(),
            excludeVerboseContent: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Amazon CloudWatch Logs configuration.' })
          .exactOptional(),
        authenticationType: z
          .enum(['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT', 'AWS_LAMBDA'])
          .meta({
            description:
              'The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.',
          }),
        userPoolConfig: z
          .object({
            userPoolId: z
              .intersection(StringSchema, z.any().meta({ description: 'The user pool ID.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region in which the user pool was created.',
                  }),
              )
              .exactOptional(),
            defaultAction: z
              .intersection(
                DefaultActionSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
                  }),
              )
              .exactOptional(),
            appIdClientRegex: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Amazon Cognito user pool configuration.' })
          .exactOptional(),
        openIDConnectConfig: z
          .object({
            issuer: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.',
                  }),
              )
              .exactOptional(),
            clientId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.',
                  }),
              )
              .exactOptional(),
            iatTTL: z
              .intersection(
                LongSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The number of milliseconds that a token is valid after it's issued to a user.",
                  }),
              )
              .exactOptional(),
            authTTL: z
              .intersection(
                LongSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of milliseconds that a token is valid after being authenticated.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an OpenID Connect (OIDC) configuration.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map with keys of <code>TagKey</code> objects and values of <code>TagValue</code> objects.',
          })
          .exactOptional(),
        additionalAuthenticationProviders: z
          .array(AdditionalAuthenticationProviderSchema)
          .meta({
            description:
              'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
          })
          .exactOptional(),
        xrayEnabled: z
          .boolean()
          .meta({
            description:
              'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
          })
          .exactOptional(),
        lambdaAuthorizerConfig: z
          .object({
            authorizerResultTtlInSeconds: z
              .intersection(
                TTLSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.",
                  }),
              )
              .exactOptional(),
            authorizerUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name "arn:aws:lambda:us-east-2:111122223333:function:my-function" --statement-id "appsync" --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>',
                  }),
              )
              .exactOptional(),
            identityValidationExpression: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A regular expression for validation of tokens before the Lambda function is called.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A <code>LambdaAuthorizerConfig</code> specifies how to authorize AppSync API access when using the <code>AWS_LAMBDA</code> authorizer mode. Be aware that an AppSync API can have only one Lambda authorizer configured at a time.',
          })
          .exactOptional(),
        visibility: z
          .enum(['GLOBAL', 'PRIVATE'])
          .meta({
            description:
              'Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.',
          })
          .exactOptional(),
        apiType: z
          .enum(['GRAPHQL', 'MERGED'])
          .meta({
            description:
              'The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).',
          })
          .exactOptional(),
        mergedApiExecutionRoleArn: z
          .string()
          .meta({
            description:
              'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
          })
          .exactOptional(),
        ownerContact: z
          .string()
          .meta({
            description:
              '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/types/:typeName/resolvers',
    describeRoute({
      operationId: 'ListResolvers',
      description: 'Lists the resolvers for a given API and type.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListResolversResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), typeName: z.string() })),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/types/:typeName/resolvers',
    describeRoute({
      operationId: 'CreateResolver',
      description:
        "<p>Creates a <code>Resolver</code> object.</p> <p>A resolver converts incoming requests into a format that a data source can understand, and converts the data source's responses into GraphQL.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateResolverResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        typeName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        fieldName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The name of the field to attach the resolver to.' }),
        dataSourceName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({
            description: 'The name of the data source for which the resolver is being created.',
          })
          .exactOptional(),
        requestMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({
            description:
              '<p>The mapping template to use for requests.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
          })
          .exactOptional(),
        responseMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({ description: 'The mapping template to use for responses from the data source.' })
          .exactOptional(),
        kind: z
          .enum(['UNIT', 'PIPELINE'])
          .meta({
            description:
              '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
          })
          .exactOptional(),
        pipelineConfig: z
          .object({
            functions: z
              .intersection(
                FunctionsIdsSchema,
                z.any().meta({ description: 'A list of <code>Function</code> objects.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The pipeline configuration for a resolver of kind <code>PIPELINE</code>.',
          })
          .exactOptional(),
        syncConfig: z
          .object({
            conflictHandler: z
              .intersection(
                ConflictHandlerTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
                  }),
              )
              .exactOptional(),
            conflictDetection: z
              .intersection(
                ConflictDetectionTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            lambdaConflictHandlerConfig: z
              .intersection(
                LambdaConflictHandlerConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
          })
          .exactOptional(),
        cachingConfig: z
          .object({
            ttl: z
              .intersection(
                LongSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The TTL in seconds for a resolver that has caching activated.</p> <p>Valid values are 1–3,600 seconds.</p>',
                  }),
              )
              .exactOptional(),
            cachingKeys: z
              .intersection(
                CachingKeysSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The caching keys for a resolver that has caching activated.</p> <p>Valid values are entries from the <code>$context.arguments</code>, <code>$context.source</code>, and <code>$context.identity</code> maps.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The caching configuration for a resolver that has caching activated.',
          })
          .exactOptional(),
        maxBatchSize: z
          .int()
          .min(0)
          .max(2000)
          .meta({ description: 'The maximum batching size for a resolver.' })
          .exactOptional(),
        runtime: z
          .object({
            name: z
              .intersection(
                RuntimeNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
                  }),
              )
              .exactOptional(),
            runtimeVersion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
          })
          .exactOptional(),
        code: z
          .string()
          .min(1)
          .max(32768)
          .meta({
            description:
              'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/types',
    describeRoute({
      operationId: 'CreateType',
      description: 'Creates a <code>Type</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateTypeResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        definition: z
          .string()
          .meta({
            description:
              '<p>The type definition, in GraphQL Schema Definition Language (SDL) format.</p> <p>For more information, see the <a href="http://graphql.org/learn/schema/">GraphQL SDL documentation</a>.</p>',
          }),
        format: z.enum(['SDL', 'JSON']).meta({ description: 'The type format: SDL or JSON.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/apikeys/:id',
    describeRoute({
      operationId: 'UpdateApiKey',
      description: "Updates an API key. You can update the key as long as it's not deleted.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateApiKeyResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ApiKeyValidityOutOfBoundsException',
          content: {
            'application/json': { schema: resolver(ApiKeyValidityOutOfBoundsExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), id: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A description of the purpose of the API key.' })
          .exactOptional(),
        expires: z
          .int()
          .meta({
            description:
              'From the update time, the time after which the API key expires. The date is represented as seconds since the epoch. For more information, see .',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId/apikeys/:id',
    describeRoute({
      operationId: 'DeleteApiKey',
      description: 'Deletes an API key.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteApiKeyResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), id: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/datasources/:name',
    describeRoute({
      operationId: 'GetDataSource',
      description: 'Retrieves a <code>DataSource</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDataSourceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        name: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/datasources/:name',
    describeRoute({
      operationId: 'UpdateDataSource',
      description: 'Updates a <code>DataSource</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDataSourceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        name: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'The new description for the data source.' })
          .exactOptional(),
        type: z
          .enum([
            'AWS_LAMBDA',
            'AMAZON_DYNAMODB',
            'AMAZON_ELASTICSEARCH',
            'NONE',
            'HTTP',
            'RELATIONAL_DATABASE',
            'AMAZON_OPENSEARCH_SERVICE',
            'AMAZON_EVENTBRIDGE',
          ])
          .meta({ description: 'The new data source type.' }),
        serviceRoleArn: z
          .string()
          .meta({
            description: 'The new service role Amazon Resource Name (ARN) for the data source.',
          })
          .exactOptional(),
        dynamodbConfig: z
          .object({
            tableName: z
              .intersection(StringSchema, z.any().meta({ description: 'The table name.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The Amazon Web Services Region.' }),
              )
              .exactOptional(),
            useCallerCredentials: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to TRUE to use Amazon Cognito credentials with this data source.',
                  }),
              )
              .exactOptional(),
            deltaSyncConfig: z
              .intersection(
                DeltaSyncConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'The <code>DeltaSyncConfig</code> for a versioned data source.',
                  }),
              )
              .exactOptional(),
            versioned: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to TRUE to use Conflict Detection and Resolution with this data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Amazon DynamoDB data source configuration.' })
          .exactOptional(),
        lambdaConfig: z
          .object({
            lambdaFunctionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) for the Lambda function.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Lambda data source configuration.' })
          .exactOptional(),
        elasticsearchConfig: z
          .object({
            endpoint: z
              .intersection(StringSchema, z.any().meta({ description: 'The endpoint.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The Amazon Web Services Region.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes an OpenSearch data source configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>OpenSearchServiceDataSourceConfig</a> to specify an OpenSearch data source.</p>',
          })
          .exactOptional(),
        openSearchServiceConfig: z
          .object({
            endpoint: z
              .intersection(StringSchema, z.any().meta({ description: 'The endpoint.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The Amazon Web Services Region.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an OpenSearch data source configuration.' })
          .exactOptional(),
        httpConfig: z
          .object({
            endpoint: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The HTTP URL endpoint. You can specify either the domain name or IP, and port combination, and the URL scheme must be HTTP or HTTPS. If you don't specify the port, AppSync uses the default port 80 for the HTTP endpoint and port 443 for HTTPS endpoints.",
                  }),
              )
              .exactOptional(),
            authorizationConfig: z
              .intersection(
                AuthorizationConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The authorization configuration in case the HTTP endpoint requires authorization.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an HTTP data source configuration.' })
          .exactOptional(),
        relationalDatabaseConfig: z
          .object({
            relationalDatabaseSourceType: z
              .intersection(
                RelationalDatabaseSourceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Source type for the relational database.</p> <ul> <li> <p> <b>RDS_HTTP_ENDPOINT</b>: The relational database source type is an Amazon Relational Database Service (Amazon RDS) HTTP endpoint.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            rdsHttpEndpointConfig: z
              .intersection(
                RdsHttpEndpointConfigSchema,
                z.any().meta({ description: 'Amazon RDS HTTP endpoint settings.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a relational database data source configuration.' })
          .exactOptional(),
        eventBridgeConfig: z
          .object({
            eventBusArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the event bus. For more information about event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html">Amazon EventBridge event buses</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Amazon EventBridge bus data source configuration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId/datasources/:name',
    describeRoute({
      operationId: 'DeleteDataSource',
      description: 'Deletes a <code>DataSource</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDataSourceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        name: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domainnames/:domainName',
    describeRoute({
      operationId: 'GetDomainName',
      description: 'Retrieves a custom <code>DomainName</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDomainNameResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        domainName: z
          .string()
          .regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/)
          .min(1)
          .max(253),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/domainnames/:domainName',
    describeRoute({
      operationId: 'UpdateDomainName',
      description: 'Updates a custom <code>DomainName</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDomainNameResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        domainName: z
          .string()
          .regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/)
          .min(1)
          .max(253),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/^.*$/)
          .min(0)
          .max(255)
          .meta({ description: 'A description of the <code>DomainName</code>.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/domainnames/:domainName',
    describeRoute({
      operationId: 'DeleteDomainName',
      description: 'Deletes a custom <code>DomainName</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteDomainNameResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        domainName: z
          .string()
          .regex(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/)
          .min(1)
          .max(253),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/functions/:functionId',
    describeRoute({
      operationId: 'GetFunction',
      description: 'Get a <code>Function</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetFunctionResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        functionId: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/functions/:functionId',
    describeRoute({
      operationId: 'UpdateFunction',
      description: 'Updates a <code>Function</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateFunctionResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        functionId: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The <code>Function</code> name.' }),
        description: z
          .string()
          .meta({ description: 'The <code>Function</code> description.' })
          .exactOptional(),
        dataSourceName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The <code>Function</code> <code>DataSource</code> name.' }),
        requestMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({
            description:
              'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
          })
          .exactOptional(),
        responseMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({ description: 'The <code>Function</code> request mapping template.' })
          .exactOptional(),
        functionVersion: z
          .string()
          .meta({
            description:
              'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
          })
          .exactOptional(),
        syncConfig: z
          .object({
            conflictHandler: z
              .intersection(
                ConflictHandlerTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
                  }),
              )
              .exactOptional(),
            conflictDetection: z
              .intersection(
                ConflictDetectionTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            lambdaConflictHandlerConfig: z
              .intersection(
                LambdaConflictHandlerConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
          })
          .exactOptional(),
        maxBatchSize: z
          .int()
          .min(0)
          .max(2000)
          .meta({ description: 'The maximum batching size for a resolver.' })
          .exactOptional(),
        runtime: z
          .object({
            name: z
              .intersection(
                RuntimeNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
                  }),
              )
              .exactOptional(),
            runtimeVersion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
          })
          .exactOptional(),
        code: z
          .string()
          .min(1)
          .max(32768)
          .meta({
            description:
              'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId/functions/:functionId',
    describeRoute({
      operationId: 'DeleteFunction',
      description: 'Deletes a <code>Function</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteFunctionResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        functionId: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId',
    describeRoute({
      operationId: 'GetGraphqlApi',
      description: 'Retrieves a <code>GraphqlApi</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetGraphqlApiResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId',
    describeRoute({
      operationId: 'UpdateGraphqlApi',
      description: 'Updates a <code>GraphqlApi</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateGraphqlApiResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The new name for the <code>GraphqlApi</code> object.' }),
        logConfig: z
          .object({
            fieldLogLevel: z
              .intersection(
                FieldLogLevelSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>',
                  }),
              )
              .exactOptional(),
            cloudWatchLogsRoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The service role that AppSync assumes to publish to CloudWatch logs in your account.',
                  }),
              )
              .exactOptional(),
            excludeVerboseContent: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Amazon CloudWatch Logs configuration.' })
          .exactOptional(),
        authenticationType: z
          .enum(['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT', 'AWS_LAMBDA'])
          .meta({
            description: 'The new authentication type for the <code>GraphqlApi</code> object.',
          })
          .exactOptional(),
        userPoolConfig: z
          .object({
            userPoolId: z
              .intersection(StringSchema, z.any().meta({ description: 'The user pool ID.' }))
              .exactOptional(),
            awsRegion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region in which the user pool was created.',
                  }),
              )
              .exactOptional(),
            defaultAction: z
              .intersection(
                DefaultActionSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
                  }),
              )
              .exactOptional(),
            appIdClientRegex: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an Amazon Cognito user pool configuration.' })
          .exactOptional(),
        openIDConnectConfig: z
          .object({
            issuer: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.',
                  }),
              )
              .exactOptional(),
            clientId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.',
                  }),
              )
              .exactOptional(),
            iatTTL: z
              .intersection(
                LongSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The number of milliseconds that a token is valid after it's issued to a user.",
                  }),
              )
              .exactOptional(),
            authTTL: z
              .intersection(
                LongSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of milliseconds that a token is valid after being authenticated.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an OpenID Connect (OIDC) configuration.' })
          .exactOptional(),
        additionalAuthenticationProviders: z
          .array(AdditionalAuthenticationProviderSchema)
          .meta({
            description:
              'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
          })
          .exactOptional(),
        xrayEnabled: z
          .boolean()
          .meta({
            description:
              'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
          })
          .exactOptional(),
        lambdaAuthorizerConfig: z
          .object({
            authorizerResultTtlInSeconds: z
              .intersection(
                TTLSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.",
                  }),
              )
              .exactOptional(),
            authorizerUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name "arn:aws:lambda:us-east-2:111122223333:function:my-function" --statement-id "appsync" --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>',
                  }),
              )
              .exactOptional(),
            identityValidationExpression: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A regular expression for validation of tokens before the Lambda function is called.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A <code>LambdaAuthorizerConfig</code> specifies how to authorize AppSync API access when using the <code>AWS_LAMBDA</code> authorizer mode. Be aware that an AppSync API can have only one Lambda authorizer configured at a time.',
          })
          .exactOptional(),
        mergedApiExecutionRoleArn: z
          .string()
          .meta({
            description:
              'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
          })
          .exactOptional(),
        ownerContact: z
          .string()
          .meta({
            description:
              '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId',
    describeRoute({
      operationId: 'DeleteGraphqlApi',
      description: 'Deletes a <code>GraphqlApi</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteGraphqlApiResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/types/:typeName/resolvers/:fieldName',
    describeRoute({
      operationId: 'GetResolver',
      description: 'Retrieves a <code>Resolver</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetResolverResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        typeName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
        fieldName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/types/:typeName/resolvers/:fieldName',
    describeRoute({
      operationId: 'UpdateResolver',
      description: 'Updates a <code>Resolver</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateResolverResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        typeName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
        fieldName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        dataSourceName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The new data source name.' })
          .exactOptional(),
        requestMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({
            description:
              '<p>The new request mapping template.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
          })
          .exactOptional(),
        responseMappingTemplate: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(65536)
          .meta({ description: 'The new response mapping template.' })
          .exactOptional(),
        kind: z
          .enum(['UNIT', 'PIPELINE'])
          .meta({
            description:
              '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
          })
          .exactOptional(),
        pipelineConfig: z
          .object({
            functions: z
              .intersection(
                FunctionsIdsSchema,
                z.any().meta({ description: 'A list of <code>Function</code> objects.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The pipeline configuration for a resolver of kind <code>PIPELINE</code>.',
          })
          .exactOptional(),
        syncConfig: z
          .object({
            conflictHandler: z
              .intersection(
                ConflictHandlerTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
                  }),
              )
              .exactOptional(),
            conflictDetection: z
              .intersection(
                ConflictDetectionTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            lambdaConflictHandlerConfig: z
              .intersection(
                LambdaConflictHandlerConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
          })
          .exactOptional(),
        cachingConfig: z
          .object({
            ttl: z
              .intersection(
                LongSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The TTL in seconds for a resolver that has caching activated.</p> <p>Valid values are 1–3,600 seconds.</p>',
                  }),
              )
              .exactOptional(),
            cachingKeys: z
              .intersection(
                CachingKeysSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The caching keys for a resolver that has caching activated.</p> <p>Valid values are entries from the <code>$context.arguments</code>, <code>$context.source</code>, and <code>$context.identity</code> maps.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The caching configuration for a resolver that has caching activated.',
          })
          .exactOptional(),
        maxBatchSize: z
          .int()
          .min(0)
          .max(2000)
          .meta({ description: 'The maximum batching size for a resolver.' })
          .exactOptional(),
        runtime: z
          .object({
            name: z
              .intersection(
                RuntimeNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
                  }),
              )
              .exactOptional(),
            runtimeVersion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
          })
          .exactOptional(),
        code: z
          .string()
          .min(1)
          .max(32768)
          .meta({
            description:
              'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId/types/:typeName/resolvers/:fieldName',
    describeRoute({
      operationId: 'DeleteResolver',
      description: 'Deletes a <code>Resolver</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteResolverResponseSchema) } },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        typeName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
        fieldName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/types/:typeName',
    describeRoute({
      operationId: 'UpdateType',
      description: 'Updates a <code>Type</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateTypeResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        typeName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        definition: z.string().meta({ description: 'The new definition.' }).exactOptional(),
        format: z.enum(['SDL', 'JSON']).meta({ description: 'The new type format: SDL or JSON.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId/types/:typeName',
    describeRoute({
      operationId: 'DeleteType',
      description: 'Deletes a <code>Type</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteTypeResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        typeName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations/:associationId',
    describeRoute({
      operationId: 'DisassociateMergedGraphqlApi',
      description:
        "Deletes an association between a Merged API and source API using the source API's identifier and the association ID.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DisassociateMergedGraphqlApiResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ sourceApiIdentifier: z.string(), associationId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId',
    describeRoute({
      operationId: 'GetSourceApiAssociation',
      description: 'Retrieves a <code>SourceApiAssociation</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetSourceApiAssociationResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ mergedApiIdentifier: z.string(), associationId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId',
    describeRoute({
      operationId: 'UpdateSourceApiAssociation',
      description:
        'Updates some of the configuration choices of a particular source API association.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateSourceApiAssociationResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ associationId: z.string(), mergedApiIdentifier: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z.string().meta({ description: 'The description field.' }).exactOptional(),
        sourceApiAssociationConfig: z
          .object({
            mergeType: z
              .intersection(
                MergeTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes properties used to specify configurations related to a source API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId',
    describeRoute({
      operationId: 'DisassociateSourceGraphqlApi',
      description:
        "Deletes an association between a Merged API and source API using the Merged API's identifier and the association ID.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DisassociateSourceGraphqlApiResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ mergedApiIdentifier: z.string(), associationId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane-evaluatecode',
    describeRoute({
      operationId: 'EvaluateCode',
      description:
        'Evaluates the given code and returns the response. The code definition requirements depend on the specified runtime. For <code>APPSYNC_JS</code> runtimes, the code defines the request and response functions. The request function takes the incoming request after a GraphQL operation is parsed and converts it into a request configuration for the selected data source operation. The response function interprets responses from the data source and maps it to the shape of the GraphQL field output type. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EvaluateCodeResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        runtime: z
          .object({
            name: z
              .intersection(
                RuntimeNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
                  }),
              )
              .exactOptional(),
            runtimeVersion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
          }),
        code: z
          .string()
          .min(1)
          .max(32768)
          .meta({
            description:
              'The code definition to be evaluated. Note that <code>code</code> and <code>runtime</code> are both required for this action. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          }),
        context: z
          .string()
          .regex(/^[\s\S]*$/)
          .min(2)
          .max(28000)
          .meta({
            description:
              'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
          }),
        function: z
          .string()
          .meta({
            description:
              'The function within the code to be evaluated. If provided, the valid values are <code>request</code> and <code>response</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataplane-evaluatetemplate',
    describeRoute({
      operationId: 'EvaluateMappingTemplate',
      description:
        '<p>Evaluates a given template and returns the response. The mapping template can be a request or response template.</p> <p>Request templates take the incoming request after a GraphQL operation is parsed and convert it into a request configuration for the selected data source operation. Response templates interpret responses from the data source and map it to the shape of the GraphQL field output type.</p> <p>Mapping templates are written in the Apache Velocity Template Language (VTL).</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(EvaluateMappingTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        template: z
          .string()
          .regex(/^[\s\S]*$/)
          .min(2)
          .max(65536)
          .meta({
            description:
              'The mapping template; this can be a request or response template. A <code>template</code> is required for this action.',
          }),
        context: z
          .string()
          .regex(/^[\s\S]*$/)
          .min(2)
          .max(28000)
          .meta({
            description:
              'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apis/:apiId/FlushCache',
    describeRoute({
      operationId: 'FlushApiCache',
      description: 'Flushes an <code>ApiCache</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(FlushApiCacheResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/schema#format',
    describeRoute({
      operationId: 'GetIntrospectionSchema',
      description: 'Retrieves the introspection schema for a GraphQL API.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetIntrospectionSchemaResponseSchema) },
          },
        },
        '480': {
          description: 'GraphQLSchemaException',
          content: { 'application/json': { schema: resolver(GraphQLSchemaExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['SDL', 'JSON']),
        includeDirectives: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/schemacreation',
    describeRoute({
      operationId: 'GetSchemaCreationStatus',
      description: 'Retrieves the current status of a schema creation operation.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetSchemaCreationStatusResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/schemacreation',
    describeRoute({
      operationId: 'StartSchemaCreation',
      description:
        '<p>Adds a new schema to your GraphQL API.</p> <p>This operation is asynchronous. Use to determine when it has completed.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartSchemaCreationResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        definition: z
          .string()
          .meta({ description: 'The schema definition, in GraphQL schema language format.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/types/:typeName#format',
    describeRoute({
      operationId: 'GetType',
      description: 'Retrieves a <code>Type</code> object.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetTypeResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        apiId: z.string(),
        typeName: z
          .string()
          .regex(/[_A-Za-z][_0-9A-Za-z]*/)
          .min(1)
          .max(65536),
      }),
    ),
    validator('query', z.object({ format: z.enum(['SDL', 'JSON']) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/functions/:functionId/resolvers',
    describeRoute({
      operationId: 'ListResolversByFunction',
      description: 'List the resolvers that are associated with a specific function.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListResolversByFunctionResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), functionId: z.string() })),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/sourceApiAssociations',
    describeRoute({
      operationId: 'ListSourceApiAssociations',
      description: 'Lists the <code>SourceApiAssociationSummary</code> data.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListSourceApiAssociationsResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:resourceArn',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'Lists the tags for a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:appsync:[A-Za-z0-9_\/.-]{0,63}:\d{12}:apis\/[0-9A-Za-z_-]{26}$/)
          .min(70)
          .max(75),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:resourceArn',
    describeRoute({
      operationId: 'TagResource',
      description: 'Tags a resource with user-supplied tags.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:appsync:[A-Za-z0-9_\/.-]{0,63}:\d{12}:apis\/[0-9A-Za-z_-]{26}$/)
          .min(70)
          .max(75),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map with keys of <code>TagKey</code> objects and values of <code>TagValue</code> objects.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apis/:apiId/types#format',
    describeRoute({
      operationId: 'ListTypes',
      description: 'Lists the types for a given API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTypesResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['SDL', 'JSON']),
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId/types#format',
    describeRoute({
      operationId: 'ListTypesByAssociation',
      description: 'Lists <code>Type</code> objects by the source API association ID.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListTypesByAssociationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ mergedApiIdentifier: z.string(), associationId: z.string() })),
    validator(
      'query',
      z.object({
        format: z.enum(['SDL', 'JSON']),
        nextToken: z
          .string()
          .regex(/[\\S]+/)
          .min(1)
          .max(65536)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(25),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId/merge',
    describeRoute({
      operationId: 'StartSchemaMerge',
      description:
        'Initiates a merge operation. Returns a status that shows the result of the merge operation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartSchemaMergeResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ associationId: z.string(), mergedApiIdentifier: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resourceArn#tagKeys',
    describeRoute({
      operationId: 'UntagResource',
      description: 'Untags a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:appsync:[A-Za-z0-9_\/.-]{0,63}:\d{12}:apis\/[0-9A-Za-z_-]{26}$/)
          .min(70)
          .max(75),
      }),
    ),
    validator(
      'query',
      z.object({
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apis/:apiId/ApiCaches/update',
    describeRoute({
      operationId: 'UpdateApiCache',
      description: 'Updates the cache for the GraphQL API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateApiCacheResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ttl: z
          .int()
          .meta({
            description:
              '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
          }),
        apiCachingBehavior: z
          .enum(['FULL_REQUEST_CACHING', 'PER_RESOLVER_CACHING'])
          .meta({
            description:
              '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
          }),
        type: z
          .enum([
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
          ])
          .meta({
            description:
              '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
