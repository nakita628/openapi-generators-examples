import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArgumentSchema,
  NoSuchDistributionSchema,
  TooManyDistributionCNAMEsSchema,
  IllegalUpdateSchema,
  AccessDeniedSchema,
  CopyDistributionResultSchema,
  CNAMEAlreadyExistsSchema,
  DistributionAlreadyExistsSchema,
  InvalidOriginSchema,
  InvalidOriginAccessIdentitySchema,
  InvalidOriginAccessControlSchema,
  InvalidIfMatchVersionSchema,
  PreconditionFailedSchema,
  TooManyTrustedSignersSchema,
  TrustedSignerDoesNotExistSchema,
  InvalidViewerCertificateSchema,
  InvalidMinimumProtocolVersionSchema,
  MissingBodySchema,
  TooManyDistributionsSchema,
  InvalidDefaultRootObjectSchema,
  InvalidRelativePathSchema,
  InvalidErrorCodeSchema,
  InvalidResponseCodeSchema,
  InvalidRequiredProtocolSchema,
  NoSuchOriginSchema,
  TooManyOriginsSchema,
  TooManyOriginGroupsPerDistributionSchema,
  TooManyCacheBehaviorsSchema,
  TooManyCookieNamesInWhiteListSchema,
  InvalidForwardCookiesSchema,
  TooManyHeadersInForwardedValuesSchema,
  InvalidHeadersForS3OriginSchema,
  InconsistentQuantitiesSchema,
  TooManyCertificatesSchema,
  InvalidLocationCodeSchema,
  InvalidGeoRestrictionParameterSchema,
  InvalidProtocolSettingsSchema,
  InvalidTTLOrderSchema,
  InvalidWebACLIdSchema,
  TooManyOriginCustomHeadersSchema,
  TooManyQueryStringParametersSchema,
  InvalidQueryStringParametersSchema,
  TooManyDistributionsWithLambdaAssociationsSchema,
  TooManyDistributionsWithSingleFunctionARNSchema,
  TooManyLambdaFunctionAssociationsSchema,
  InvalidLambdaFunctionAssociationSchema,
  TooManyDistributionsWithFunctionAssociationsSchema,
  TooManyFunctionAssociationsSchema,
  InvalidFunctionAssociationSchema,
  InvalidOriginReadTimeoutSchema,
  InvalidOriginKeepaliveTimeoutSchema,
  NoSuchFieldLevelEncryptionConfigSchema,
  IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema,
  TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema,
  NoSuchCachePolicySchema,
  TooManyDistributionsAssociatedToCachePolicySchema,
  TooManyDistributionsAssociatedToOriginAccessControlSchema,
  NoSuchResponseHeadersPolicySchema,
  TooManyDistributionsAssociatedToResponseHeadersPolicySchema,
  NoSuchOriginRequestPolicySchema,
  TooManyDistributionsAssociatedToOriginRequestPolicySchema,
  TooManyDistributionsAssociatedToKeyGroupSchema,
  TooManyKeyGroupsAssociatedToDistributionSchema,
  TrustedKeyGroupDoesNotExistSchema,
  NoSuchRealtimeLogConfigSchema,
  RealtimeLogConfigOwnerMismatchSchema,
  CreateCachePolicyResultSchema,
  CachePolicyAlreadyExistsSchema,
  TooManyCachePoliciesSchema,
  TooManyHeadersInCachePolicySchema,
  TooManyCookiesInCachePolicySchema,
  TooManyQueryStringsInCachePolicySchema,
  CreateCloudFrontOriginAccessIdentityResultSchema,
  CloudFrontOriginAccessIdentityAlreadyExistsSchema,
  TooManyCloudFrontOriginAccessIdentitiesSchema,
  CreateContinuousDeploymentPolicyResultSchema,
  ContinuousDeploymentPolicyAlreadyExistsSchema,
  TooManyContinuousDeploymentPoliciesSchema,
  StagingDistributionInUseSchema,
  CreateDistributionResultSchema,
  IllegalOriginAccessConfigurationSchema,
  ContinuousDeploymentPolicyInUseSchema,
  NoSuchContinuousDeploymentPolicySchema,
  InvalidDomainNameForOriginAccessControlSchema,
  CreateDistributionWithTagsResultSchema,
  InvalidTaggingSchema,
  CreateFieldLevelEncryptionConfigResultSchema,
  NoSuchFieldLevelEncryptionProfileSchema,
  FieldLevelEncryptionConfigAlreadyExistsSchema,
  TooManyFieldLevelEncryptionConfigsSchema,
  TooManyFieldLevelEncryptionQueryArgProfilesSchema,
  TooManyFieldLevelEncryptionContentTypeProfilesSchema,
  QueryArgProfileEmptySchema,
  CreateFieldLevelEncryptionProfileResultSchema,
  NoSuchPublicKeySchema,
  FieldLevelEncryptionProfileAlreadyExistsSchema,
  FieldLevelEncryptionProfileSizeExceededSchema,
  TooManyFieldLevelEncryptionProfilesSchema,
  TooManyFieldLevelEncryptionEncryptionEntitiesSchema,
  TooManyFieldLevelEncryptionFieldPatternsSchema,
  CreateFunctionResultSchema,
  TooManyFunctionsSchema,
  FunctionAlreadyExistsSchema,
  FunctionSizeLimitExceededSchema,
  UnsupportedOperationSchema,
  CreateInvalidationResultSchema,
  BatchTooLargeSchema,
  TooManyInvalidationsInProgressSchema,
  CreateKeyGroupResultSchema,
  KeyGroupAlreadyExistsSchema,
  TooManyKeyGroupsSchema,
  TooManyPublicKeysInKeyGroupSchema,
  CreateMonitoringSubscriptionResultSchema,
  MonitoringSubscriptionAlreadyExistsSchema,
  CreateOriginAccessControlResultSchema,
  OriginAccessControlAlreadyExistsSchema,
  TooManyOriginAccessControlsSchema,
  CreateOriginRequestPolicyResultSchema,
  OriginRequestPolicyAlreadyExistsSchema,
  TooManyOriginRequestPoliciesSchema,
  TooManyHeadersInOriginRequestPolicySchema,
  TooManyCookiesInOriginRequestPolicySchema,
  TooManyQueryStringsInOriginRequestPolicySchema,
  CreatePublicKeyResultSchema,
  PublicKeyAlreadyExistsSchema,
  TooManyPublicKeysSchema,
  CreateRealtimeLogConfigResultSchema,
  RealtimeLogConfigAlreadyExistsSchema,
  TooManyRealtimeLogConfigsSchema,
  CreateResponseHeadersPolicyResultSchema,
  ResponseHeadersPolicyAlreadyExistsSchema,
  TooManyResponseHeadersPoliciesSchema,
  TooManyCustomHeadersInResponseHeadersPolicySchema,
  TooLongCSPInResponseHeadersPolicySchema,
  TooManyRemoveHeadersInResponseHeadersPolicySchema,
  CreateStreamingDistributionResultSchema,
  StreamingDistributionAlreadyExistsSchema,
  TooManyStreamingDistributionCNAMEsSchema,
  TooManyStreamingDistributionsSchema,
  CreateStreamingDistributionWithTagsResultSchema,
  IllegalDeleteSchema,
  CachePolicyInUseSchema,
  NoSuchCloudFrontOriginAccessIdentitySchema,
  CloudFrontOriginAccessIdentityInUseSchema,
  DistributionNotDisabledSchema,
  FieldLevelEncryptionConfigInUseSchema,
  FieldLevelEncryptionProfileInUseSchema,
  NoSuchFunctionExistsSchema,
  FunctionInUseSchema,
  NoSuchResourceSchema,
  ResourceInUseSchema,
  DeleteMonitoringSubscriptionResultSchema,
  NoSuchMonitoringSubscriptionSchema,
  NoSuchOriginAccessControlSchema,
  OriginAccessControlInUseSchema,
  OriginRequestPolicyInUseSchema,
  PublicKeyInUseSchema,
  RealtimeLogConfigInUseSchema,
  ResponseHeadersPolicyInUseSchema,
  StreamingDistributionNotDisabledSchema,
  NoSuchStreamingDistributionSchema,
  DescribeFunctionResultSchema,
  GetCachePolicyResultSchema,
  GetCachePolicyConfigResultSchema,
  GetCloudFrontOriginAccessIdentityResultSchema,
  GetCloudFrontOriginAccessIdentityConfigResultSchema,
  GetContinuousDeploymentPolicyResultSchema,
  GetContinuousDeploymentPolicyConfigResultSchema,
  GetDistributionResultSchema,
  GetDistributionConfigResultSchema,
  GetFieldLevelEncryptionResultSchema,
  GetFieldLevelEncryptionConfigResultSchema,
  GetFieldLevelEncryptionProfileResultSchema,
  GetFieldLevelEncryptionProfileConfigResultSchema,
  GetFunctionResultSchema,
  GetInvalidationResultSchema,
  NoSuchInvalidationSchema,
  GetKeyGroupResultSchema,
  GetKeyGroupConfigResultSchema,
  GetMonitoringSubscriptionResultSchema,
  GetOriginAccessControlResultSchema,
  GetOriginAccessControlConfigResultSchema,
  GetOriginRequestPolicyResultSchema,
  GetOriginRequestPolicyConfigResultSchema,
  GetPublicKeyResultSchema,
  GetPublicKeyConfigResultSchema,
  GetRealtimeLogConfigResultSchema,
  GetResponseHeadersPolicyResultSchema,
  GetResponseHeadersPolicyConfigResultSchema,
  GetStreamingDistributionResultSchema,
  GetStreamingDistributionConfigResultSchema,
  ListCachePoliciesResultSchema,
  ListCloudFrontOriginAccessIdentitiesResultSchema,
  ListConflictingAliasesResultSchema,
  ListContinuousDeploymentPoliciesResultSchema,
  ListDistributionsResultSchema,
  ListDistributionsByCachePolicyIdResultSchema,
  ListDistributionsByKeyGroupResultSchema,
  ListDistributionsByOriginRequestPolicyIdResultSchema,
  ListDistributionsByRealtimeLogConfigResultSchema,
  ListDistributionsByResponseHeadersPolicyIdResultSchema,
  ListDistributionsByWebACLIdResultSchema,
  ListFieldLevelEncryptionConfigsResultSchema,
  ListFieldLevelEncryptionProfilesResultSchema,
  ListFunctionsResultSchema,
  ListInvalidationsResultSchema,
  ListKeyGroupsResultSchema,
  ListOriginAccessControlsResultSchema,
  ListOriginRequestPoliciesResultSchema,
  ListPublicKeysResultSchema,
  ListRealtimeLogConfigsResultSchema,
  ListResponseHeadersPoliciesResultSchema,
  ListStreamingDistributionsResultSchema,
  ListTagsForResourceResultSchema,
  PublishFunctionResultSchema,
  TestFunctionResultSchema,
  TestFunctionFailedSchema,
  UpdateCachePolicyResultSchema,
  UpdateCloudFrontOriginAccessIdentityResultSchema,
  UpdateContinuousDeploymentPolicyResultSchema,
  UpdateDistributionResultSchema,
  UpdateDistributionWithStagingConfigResultSchema,
  UpdateFieldLevelEncryptionConfigResultSchema,
  UpdateFieldLevelEncryptionProfileResultSchema,
  UpdateFunctionResultSchema,
  UpdateKeyGroupResultSchema,
  UpdateOriginAccessControlResultSchema,
  UpdateOriginRequestPolicyResultSchema,
  UpdatePublicKeyResultSchema,
  CannotChangeImmutablePublicKeyFieldsSchema,
  UpdateRealtimeLogConfigResultSchema,
  UpdateResponseHeadersPolicyResultSchema,
  UpdateStreamingDistributionResultSchema,
} from '../components'

export const _20200531Handler = new Hono()
  .put(
    '/2020-05-31/distribution/:TargetDistributionId/associate-alias#Alias',
    describeRoute({
      operationId: 'AssociateAlias2020_05_31',
      description:
        '<p>Associates an alias (also known as a CNAME or an alternate domain name) with a CloudFront distribution.</p> <p>With this operation you can move an alias that\'s already in use on a CloudFront distribution to a different distribution in one step. This prevents the downtime that could occur if you first remove the alias from one distribution and then separately add the alias to another distribution.</p> <p>To use this operation to associate an alias with a distribution, you provide the alias and the ID of the target distribution for the alias. For more information, including how to set up the target distribution, prerequisites that you must complete, and other restrictions, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html#alternate-domain-names-move">Moving an alternate domain name to a different distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '482': {
          description: 'TooManyDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyDistributionCNAMEsSchema) } },
        },
        '483': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '484': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ TargetDistributionId: z.string() })),
    validator('query', z.object({ Alias: z.string() })),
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
    '/2020-05-31/distribution/:PrimaryDistributionId/copy',
    describeRoute({
      operationId: 'CopyDistribution2020_05_31',
      description:
        '<p>Creates a staging distribution using the configuration of the provided primary distribution. A staging distribution is a copy of an existing distribution (called the primary distribution) that you can use in a continuous deployment workflow.</p> <p>After you create a staging distribution, you can use <code>UpdateDistribution</code> to modify the staging distribution\'s configuration. Then you can use <code>CreateContinuousDeploymentPolicy</code> to incrementally move traffic to the staging distribution.</p> <p>This API operation requires the following IAM permissions:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_GetDistribution.html">GetDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CreateDistribution.html">CreateDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CopyDistribution.html">CopyDistribution</a> </p> </li> </ul>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDistributionResultSchema) } },
        },
        '480': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '481': {
          description: 'DistributionAlreadyExists',
          content: { 'text/xml': { schema: resolver(DistributionAlreadyExistsSchema) } },
        },
        '482': {
          description: 'InvalidOrigin',
          content: { 'text/xml': { schema: resolver(InvalidOriginSchema) } },
        },
        '483': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '484': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '485': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '486': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '487': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '488': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '489': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '490': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '491': {
          description: 'InvalidViewerCertificate',
          content: { 'text/xml': { schema: resolver(InvalidViewerCertificateSchema) } },
        },
        '492': {
          description: 'InvalidMinimumProtocolVersion',
          content: { 'text/xml': { schema: resolver(InvalidMinimumProtocolVersionSchema) } },
        },
        '493': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '494': {
          description: 'TooManyDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyDistributionCNAMEsSchema) } },
        },
        '495': {
          description: 'TooManyDistributions',
          content: { 'text/xml': { schema: resolver(TooManyDistributionsSchema) } },
        },
        '496': {
          description: 'InvalidDefaultRootObject',
          content: { 'text/xml': { schema: resolver(InvalidDefaultRootObjectSchema) } },
        },
        '497': {
          description: 'InvalidRelativePath',
          content: { 'text/xml': { schema: resolver(InvalidRelativePathSchema) } },
        },
        '498': {
          description: 'InvalidErrorCode',
          content: { 'text/xml': { schema: resolver(InvalidErrorCodeSchema) } },
        },
        '499': {
          description: 'InvalidResponseCode',
          content: { 'text/xml': { schema: resolver(InvalidResponseCodeSchema) } },
        },
        '500': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '501': {
          description: 'InvalidRequiredProtocol',
          content: { 'text/xml': { schema: resolver(InvalidRequiredProtocolSchema) } },
        },
        '502': {
          description: 'NoSuchOrigin',
          content: { 'text/xml': { schema: resolver(NoSuchOriginSchema) } },
        },
        '503': {
          description: 'TooManyOrigins',
          content: { 'text/xml': { schema: resolver(TooManyOriginsSchema) } },
        },
        '504': {
          description: 'TooManyOriginGroupsPerDistribution',
          content: { 'text/xml': { schema: resolver(TooManyOriginGroupsPerDistributionSchema) } },
        },
        '505': {
          description: 'TooManyCacheBehaviors',
          content: { 'text/xml': { schema: resolver(TooManyCacheBehaviorsSchema) } },
        },
        '506': {
          description: 'TooManyCookieNamesInWhiteList',
          content: { 'text/xml': { schema: resolver(TooManyCookieNamesInWhiteListSchema) } },
        },
        '507': {
          description: 'InvalidForwardCookies',
          content: { 'text/xml': { schema: resolver(InvalidForwardCookiesSchema) } },
        },
        '508': {
          description: 'TooManyHeadersInForwardedValues',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInForwardedValuesSchema) } },
        },
        '509': {
          description: 'InvalidHeadersForS3Origin',
          content: { 'text/xml': { schema: resolver(InvalidHeadersForS3OriginSchema) } },
        },
        '510': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '511': {
          description: 'TooManyCertificates',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesSchema) } },
        },
        '512': {
          description: 'InvalidLocationCode',
          content: { 'text/xml': { schema: resolver(InvalidLocationCodeSchema) } },
        },
        '513': {
          description: 'InvalidGeoRestrictionParameter',
          content: { 'text/xml': { schema: resolver(InvalidGeoRestrictionParameterSchema) } },
        },
        '514': {
          description: 'InvalidProtocolSettings',
          content: { 'text/xml': { schema: resolver(InvalidProtocolSettingsSchema) } },
        },
        '515': {
          description: 'InvalidTTLOrder',
          content: { 'text/xml': { schema: resolver(InvalidTTLOrderSchema) } },
        },
        '516': {
          description: 'InvalidWebACLId',
          content: { 'text/xml': { schema: resolver(InvalidWebACLIdSchema) } },
        },
        '517': {
          description: 'TooManyOriginCustomHeaders',
          content: { 'text/xml': { schema: resolver(TooManyOriginCustomHeadersSchema) } },
        },
        '518': {
          description: 'TooManyQueryStringParameters',
          content: { 'text/xml': { schema: resolver(TooManyQueryStringParametersSchema) } },
        },
        '519': {
          description: 'InvalidQueryStringParameters',
          content: { 'text/xml': { schema: resolver(InvalidQueryStringParametersSchema) } },
        },
        '520': {
          description: 'TooManyDistributionsWithLambdaAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithLambdaAssociationsSchema) },
          },
        },
        '521': {
          description: 'TooManyDistributionsWithSingleFunctionARN',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithSingleFunctionARNSchema) },
          },
        },
        '522': {
          description: 'TooManyLambdaFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyLambdaFunctionAssociationsSchema) } },
        },
        '523': {
          description: 'InvalidLambdaFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidLambdaFunctionAssociationSchema) } },
        },
        '524': {
          description: 'TooManyDistributionsWithFunctionAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithFunctionAssociationsSchema) },
          },
        },
        '525': {
          description: 'TooManyFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyFunctionAssociationsSchema) } },
        },
        '526': {
          description: 'InvalidFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidFunctionAssociationSchema) } },
        },
        '527': {
          description: 'InvalidOriginReadTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginReadTimeoutSchema) } },
        },
        '528': {
          description: 'InvalidOriginKeepaliveTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginKeepaliveTimeoutSchema) } },
        },
        '529': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
        '530': {
          description: 'IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior',
          content: {
            'text/xml': {
              schema: resolver(IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema),
            },
          },
        },
        '531': {
          description: 'TooManyDistributionsAssociatedToFieldLevelEncryptionConfig',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema),
            },
          },
        },
        '532': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '533': {
          description: 'TooManyDistributionsAssociatedToCachePolicy',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToCachePolicySchema) },
          },
        },
        '534': {
          description: 'TooManyDistributionsAssociatedToOriginAccessControl',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginAccessControlSchema),
            },
          },
        },
        '535': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '536': {
          description: 'TooManyDistributionsAssociatedToResponseHeadersPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToResponseHeadersPolicySchema),
            },
          },
        },
        '537': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '538': {
          description: 'TooManyDistributionsAssociatedToOriginRequestPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginRequestPolicySchema),
            },
          },
        },
        '539': {
          description: 'TooManyDistributionsAssociatedToKeyGroup',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToKeyGroupSchema) },
          },
        },
        '540': {
          description: 'TooManyKeyGroupsAssociatedToDistribution',
          content: {
            'text/xml': { schema: resolver(TooManyKeyGroupsAssociatedToDistributionSchema) },
          },
        },
        '541': {
          description: 'TrustedKeyGroupDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedKeyGroupDoesNotExistSchema) } },
        },
        '542': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '543': {
          description: 'RealtimeLogConfigOwnerMismatch',
          content: { 'text/xml': { schema: resolver(RealtimeLogConfigOwnerMismatchSchema) } },
        },
      },
    }),
    validator('param', z.object({ PrimaryDistributionId: z.string() })),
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
        staging: z.stringbool().exactOptional(),
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/cache-policy',
    describeRoute({
      operationId: 'ListCachePolicies2020_05_31',
      description:
        '<p>Gets a list of cache policies.</p> <p>You can optionally apply a filter to return only the managed policies created by Amazon Web Services, or only the custom policies created in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListCachePoliciesResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Type: z.enum(['managed', 'custom']).exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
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
    '/2020-05-31/cache-policy',
    describeRoute({
      operationId: 'CreateCachePolicy2020_05_31',
      description:
        "<p>Creates a cache policy.</p> <p>After you create a cache policy, you can attach it to one or more cache behaviors. When it's attached to a cache behavior, the cache policy determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the <i>cache key</i>. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p> <p>For more information about cache policies, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html\">Controlling the cache key</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>",
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCachePolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '483': {
          description: 'CachePolicyAlreadyExists',
          content: { 'text/xml': { schema: resolver(CachePolicyAlreadyExistsSchema) } },
        },
        '484': {
          description: 'TooManyCachePolicies',
          content: { 'text/xml': { schema: resolver(TooManyCachePoliciesSchema) } },
        },
        '485': {
          description: 'TooManyHeadersInCachePolicy',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInCachePolicySchema) } },
        },
        '486': {
          description: 'TooManyCookiesInCachePolicy',
          content: { 'text/xml': { schema: resolver(TooManyCookiesInCachePolicySchema) } },
        },
        '487': {
          description: 'TooManyQueryStringsInCachePolicy',
          content: { 'text/xml': { schema: resolver(TooManyQueryStringsInCachePolicySchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/origin-access-identity/cloudfront',
    describeRoute({
      operationId: 'ListCloudFrontOriginAccessIdentities2020_05_31',
      description: 'Lists origin access identities.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListCloudFrontOriginAccessIdentitiesResultSchema) },
          },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/origin-access-identity/cloudfront',
    describeRoute({
      operationId: 'CreateCloudFrontOriginAccessIdentity2020_05_31',
      description:
        'Creates a new origin access identity. If you\'re using Amazon S3 for your origin, you can use an origin access identity to require users to access your content using a CloudFront URL instead of the Amazon S3 URL. For more information about how to use origin access identities, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateCloudFrontOriginAccessIdentityResultSchema) },
          },
        },
        '480': {
          description: 'CloudFrontOriginAccessIdentityAlreadyExists',
          content: {
            'text/xml': { schema: resolver(CloudFrontOriginAccessIdentityAlreadyExistsSchema) },
          },
        },
        '481': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '482': {
          description: 'TooManyCloudFrontOriginAccessIdentities',
          content: {
            'text/xml': { schema: resolver(TooManyCloudFrontOriginAccessIdentitiesSchema) },
          },
        },
        '483': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '484': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/continuous-deployment-policy',
    describeRoute({
      operationId: 'ListContinuousDeploymentPolicies2020_05_31',
      description:
        '<p>Gets a list of the continuous deployment policies in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListContinuousDeploymentPoliciesResultSchema) },
          },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '482': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/continuous-deployment-policy',
    describeRoute({
      operationId: 'CreateContinuousDeploymentPolicy2020_05_31',
      description:
        "<p>Creates a continuous deployment policy that distributes traffic for a custom domain name to two different CloudFront distributions.</p> <p>To use a continuous deployment policy, first use <code>CopyDistribution</code> to create a staging distribution, then use <code>UpdateDistribution</code> to modify the staging distribution's configuration.</p> <p>After you create and update a staging distribution, you can use a continuous deployment policy to incrementally move traffic to the staging distribution. This workflow enables you to test changes to a distribution's configuration before moving all of your domain's production traffic to the new configuration.</p>",
      responses: {
        '201': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateContinuousDeploymentPolicyResultSchema) },
          },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '483': {
          description: 'ContinuousDeploymentPolicyAlreadyExists',
          content: {
            'text/xml': { schema: resolver(ContinuousDeploymentPolicyAlreadyExistsSchema) },
          },
        },
        '484': {
          description: 'TooManyContinuousDeploymentPolicies',
          content: { 'text/xml': { schema: resolver(TooManyContinuousDeploymentPoliciesSchema) } },
        },
        '485': {
          description: 'StagingDistributionInUse',
          content: { 'text/xml': { schema: resolver(StagingDistributionInUseSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/distribution',
    describeRoute({
      operationId: 'ListDistributions2020_05_31',
      description: 'List CloudFront distributions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListDistributionsResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/distribution',
    describeRoute({
      operationId: 'CreateDistribution2020_05_31',
      description: 'Creates a CloudFront distribution.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDistributionResultSchema) } },
        },
        '480': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '481': {
          description: 'DistributionAlreadyExists',
          content: { 'text/xml': { schema: resolver(DistributionAlreadyExistsSchema) } },
        },
        '482': {
          description: 'InvalidOrigin',
          content: { 'text/xml': { schema: resolver(InvalidOriginSchema) } },
        },
        '483': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '484': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '485': {
          description: 'IllegalOriginAccessConfiguration',
          content: { 'text/xml': { schema: resolver(IllegalOriginAccessConfigurationSchema) } },
        },
        '486': {
          description: 'TooManyDistributionsAssociatedToOriginAccessControl',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginAccessControlSchema),
            },
          },
        },
        '487': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '488': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '489': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '490': {
          description: 'InvalidViewerCertificate',
          content: { 'text/xml': { schema: resolver(InvalidViewerCertificateSchema) } },
        },
        '491': {
          description: 'InvalidMinimumProtocolVersion',
          content: { 'text/xml': { schema: resolver(InvalidMinimumProtocolVersionSchema) } },
        },
        '492': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '493': {
          description: 'TooManyDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyDistributionCNAMEsSchema) } },
        },
        '494': {
          description: 'TooManyDistributions',
          content: { 'text/xml': { schema: resolver(TooManyDistributionsSchema) } },
        },
        '495': {
          description: 'InvalidDefaultRootObject',
          content: { 'text/xml': { schema: resolver(InvalidDefaultRootObjectSchema) } },
        },
        '496': {
          description: 'InvalidRelativePath',
          content: { 'text/xml': { schema: resolver(InvalidRelativePathSchema) } },
        },
        '497': {
          description: 'InvalidErrorCode',
          content: { 'text/xml': { schema: resolver(InvalidErrorCodeSchema) } },
        },
        '498': {
          description: 'InvalidResponseCode',
          content: { 'text/xml': { schema: resolver(InvalidResponseCodeSchema) } },
        },
        '499': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '500': {
          description: 'InvalidRequiredProtocol',
          content: { 'text/xml': { schema: resolver(InvalidRequiredProtocolSchema) } },
        },
        '501': {
          description: 'NoSuchOrigin',
          content: { 'text/xml': { schema: resolver(NoSuchOriginSchema) } },
        },
        '502': {
          description: 'TooManyOrigins',
          content: { 'text/xml': { schema: resolver(TooManyOriginsSchema) } },
        },
        '503': {
          description: 'TooManyOriginGroupsPerDistribution',
          content: { 'text/xml': { schema: resolver(TooManyOriginGroupsPerDistributionSchema) } },
        },
        '504': {
          description: 'TooManyCacheBehaviors',
          content: { 'text/xml': { schema: resolver(TooManyCacheBehaviorsSchema) } },
        },
        '505': {
          description: 'TooManyCookieNamesInWhiteList',
          content: { 'text/xml': { schema: resolver(TooManyCookieNamesInWhiteListSchema) } },
        },
        '506': {
          description: 'InvalidForwardCookies',
          content: { 'text/xml': { schema: resolver(InvalidForwardCookiesSchema) } },
        },
        '507': {
          description: 'TooManyHeadersInForwardedValues',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInForwardedValuesSchema) } },
        },
        '508': {
          description: 'InvalidHeadersForS3Origin',
          content: { 'text/xml': { schema: resolver(InvalidHeadersForS3OriginSchema) } },
        },
        '509': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '510': {
          description: 'TooManyCertificates',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesSchema) } },
        },
        '511': {
          description: 'InvalidLocationCode',
          content: { 'text/xml': { schema: resolver(InvalidLocationCodeSchema) } },
        },
        '512': {
          description: 'InvalidGeoRestrictionParameter',
          content: { 'text/xml': { schema: resolver(InvalidGeoRestrictionParameterSchema) } },
        },
        '513': {
          description: 'InvalidProtocolSettings',
          content: { 'text/xml': { schema: resolver(InvalidProtocolSettingsSchema) } },
        },
        '514': {
          description: 'InvalidTTLOrder',
          content: { 'text/xml': { schema: resolver(InvalidTTLOrderSchema) } },
        },
        '515': {
          description: 'InvalidWebACLId',
          content: { 'text/xml': { schema: resolver(InvalidWebACLIdSchema) } },
        },
        '516': {
          description: 'TooManyOriginCustomHeaders',
          content: { 'text/xml': { schema: resolver(TooManyOriginCustomHeadersSchema) } },
        },
        '517': {
          description: 'TooManyQueryStringParameters',
          content: { 'text/xml': { schema: resolver(TooManyQueryStringParametersSchema) } },
        },
        '518': {
          description: 'InvalidQueryStringParameters',
          content: { 'text/xml': { schema: resolver(InvalidQueryStringParametersSchema) } },
        },
        '519': {
          description: 'TooManyDistributionsWithLambdaAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithLambdaAssociationsSchema) },
          },
        },
        '520': {
          description: 'TooManyDistributionsWithSingleFunctionARN',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithSingleFunctionARNSchema) },
          },
        },
        '521': {
          description: 'TooManyLambdaFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyLambdaFunctionAssociationsSchema) } },
        },
        '522': {
          description: 'InvalidLambdaFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidLambdaFunctionAssociationSchema) } },
        },
        '523': {
          description: 'TooManyDistributionsWithFunctionAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithFunctionAssociationsSchema) },
          },
        },
        '524': {
          description: 'TooManyFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyFunctionAssociationsSchema) } },
        },
        '525': {
          description: 'InvalidFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidFunctionAssociationSchema) } },
        },
        '526': {
          description: 'InvalidOriginReadTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginReadTimeoutSchema) } },
        },
        '527': {
          description: 'InvalidOriginKeepaliveTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginKeepaliveTimeoutSchema) } },
        },
        '528': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
        '529': {
          description: 'IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior',
          content: {
            'text/xml': {
              schema: resolver(IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema),
            },
          },
        },
        '530': {
          description: 'TooManyDistributionsAssociatedToFieldLevelEncryptionConfig',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema),
            },
          },
        },
        '531': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '532': {
          description: 'TooManyDistributionsAssociatedToCachePolicy',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToCachePolicySchema) },
          },
        },
        '533': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '534': {
          description: 'TooManyDistributionsAssociatedToResponseHeadersPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToResponseHeadersPolicySchema),
            },
          },
        },
        '535': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '536': {
          description: 'TooManyDistributionsAssociatedToOriginRequestPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginRequestPolicySchema),
            },
          },
        },
        '537': {
          description: 'TooManyDistributionsAssociatedToKeyGroup',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToKeyGroupSchema) },
          },
        },
        '538': {
          description: 'TooManyKeyGroupsAssociatedToDistribution',
          content: {
            'text/xml': { schema: resolver(TooManyKeyGroupsAssociatedToDistributionSchema) },
          },
        },
        '539': {
          description: 'TrustedKeyGroupDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedKeyGroupDoesNotExistSchema) } },
        },
        '540': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '541': {
          description: 'RealtimeLogConfigOwnerMismatch',
          content: { 'text/xml': { schema: resolver(RealtimeLogConfigOwnerMismatchSchema) } },
        },
        '542': {
          description: 'ContinuousDeploymentPolicyInUse',
          content: { 'text/xml': { schema: resolver(ContinuousDeploymentPolicyInUseSchema) } },
        },
        '543': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
        '544': {
          description: 'InvalidDomainNameForOriginAccessControl',
          content: {
            'text/xml': { schema: resolver(InvalidDomainNameForOriginAccessControlSchema) },
          },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-05-31/distribution#WithTags',
    describeRoute({
      operationId: 'CreateDistributionWithTags2020_05_31',
      description:
        '<p>Create a new distribution with tags. This API operation requires the following IAM permissions:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CreateDistribution.html">CreateDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_TagResource.html">TagResource</a> </p> </li> </ul>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDistributionWithTagsResultSchema) } },
        },
        '480': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '481': {
          description: 'DistributionAlreadyExists',
          content: { 'text/xml': { schema: resolver(DistributionAlreadyExistsSchema) } },
        },
        '482': {
          description: 'InvalidOrigin',
          content: { 'text/xml': { schema: resolver(InvalidOriginSchema) } },
        },
        '483': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '484': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '485': {
          description: 'IllegalOriginAccessConfiguration',
          content: { 'text/xml': { schema: resolver(IllegalOriginAccessConfigurationSchema) } },
        },
        '486': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '487': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '488': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '489': {
          description: 'InvalidViewerCertificate',
          content: { 'text/xml': { schema: resolver(InvalidViewerCertificateSchema) } },
        },
        '490': {
          description: 'InvalidMinimumProtocolVersion',
          content: { 'text/xml': { schema: resolver(InvalidMinimumProtocolVersionSchema) } },
        },
        '491': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '492': {
          description: 'TooManyDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyDistributionCNAMEsSchema) } },
        },
        '493': {
          description: 'TooManyDistributions',
          content: { 'text/xml': { schema: resolver(TooManyDistributionsSchema) } },
        },
        '494': {
          description: 'InvalidDefaultRootObject',
          content: { 'text/xml': { schema: resolver(InvalidDefaultRootObjectSchema) } },
        },
        '495': {
          description: 'InvalidRelativePath',
          content: { 'text/xml': { schema: resolver(InvalidRelativePathSchema) } },
        },
        '496': {
          description: 'InvalidErrorCode',
          content: { 'text/xml': { schema: resolver(InvalidErrorCodeSchema) } },
        },
        '497': {
          description: 'InvalidResponseCode',
          content: { 'text/xml': { schema: resolver(InvalidResponseCodeSchema) } },
        },
        '498': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '499': {
          description: 'InvalidRequiredProtocol',
          content: { 'text/xml': { schema: resolver(InvalidRequiredProtocolSchema) } },
        },
        '500': {
          description: 'NoSuchOrigin',
          content: { 'text/xml': { schema: resolver(NoSuchOriginSchema) } },
        },
        '501': {
          description: 'TooManyOrigins',
          content: { 'text/xml': { schema: resolver(TooManyOriginsSchema) } },
        },
        '502': {
          description: 'TooManyOriginGroupsPerDistribution',
          content: { 'text/xml': { schema: resolver(TooManyOriginGroupsPerDistributionSchema) } },
        },
        '503': {
          description: 'TooManyCacheBehaviors',
          content: { 'text/xml': { schema: resolver(TooManyCacheBehaviorsSchema) } },
        },
        '504': {
          description: 'TooManyCookieNamesInWhiteList',
          content: { 'text/xml': { schema: resolver(TooManyCookieNamesInWhiteListSchema) } },
        },
        '505': {
          description: 'InvalidForwardCookies',
          content: { 'text/xml': { schema: resolver(InvalidForwardCookiesSchema) } },
        },
        '506': {
          description: 'TooManyHeadersInForwardedValues',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInForwardedValuesSchema) } },
        },
        '507': {
          description: 'InvalidHeadersForS3Origin',
          content: { 'text/xml': { schema: resolver(InvalidHeadersForS3OriginSchema) } },
        },
        '508': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '509': {
          description: 'TooManyCertificates',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesSchema) } },
        },
        '510': {
          description: 'InvalidLocationCode',
          content: { 'text/xml': { schema: resolver(InvalidLocationCodeSchema) } },
        },
        '511': {
          description: 'InvalidGeoRestrictionParameter',
          content: { 'text/xml': { schema: resolver(InvalidGeoRestrictionParameterSchema) } },
        },
        '512': {
          description: 'InvalidProtocolSettings',
          content: { 'text/xml': { schema: resolver(InvalidProtocolSettingsSchema) } },
        },
        '513': {
          description: 'InvalidTTLOrder',
          content: { 'text/xml': { schema: resolver(InvalidTTLOrderSchema) } },
        },
        '514': {
          description: 'InvalidWebACLId',
          content: { 'text/xml': { schema: resolver(InvalidWebACLIdSchema) } },
        },
        '515': {
          description: 'TooManyOriginCustomHeaders',
          content: { 'text/xml': { schema: resolver(TooManyOriginCustomHeadersSchema) } },
        },
        '516': {
          description: 'InvalidTagging',
          content: { 'text/xml': { schema: resolver(InvalidTaggingSchema) } },
        },
        '517': {
          description: 'TooManyQueryStringParameters',
          content: { 'text/xml': { schema: resolver(TooManyQueryStringParametersSchema) } },
        },
        '518': {
          description: 'InvalidQueryStringParameters',
          content: { 'text/xml': { schema: resolver(InvalidQueryStringParametersSchema) } },
        },
        '519': {
          description: 'TooManyDistributionsWithLambdaAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithLambdaAssociationsSchema) },
          },
        },
        '520': {
          description: 'TooManyDistributionsWithSingleFunctionARN',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithSingleFunctionARNSchema) },
          },
        },
        '521': {
          description: 'TooManyLambdaFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyLambdaFunctionAssociationsSchema) } },
        },
        '522': {
          description: 'InvalidLambdaFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidLambdaFunctionAssociationSchema) } },
        },
        '523': {
          description: 'TooManyDistributionsWithFunctionAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithFunctionAssociationsSchema) },
          },
        },
        '524': {
          description: 'TooManyFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyFunctionAssociationsSchema) } },
        },
        '525': {
          description: 'InvalidFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidFunctionAssociationSchema) } },
        },
        '526': {
          description: 'InvalidOriginReadTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginReadTimeoutSchema) } },
        },
        '527': {
          description: 'InvalidOriginKeepaliveTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginKeepaliveTimeoutSchema) } },
        },
        '528': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
        '529': {
          description: 'IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior',
          content: {
            'text/xml': {
              schema: resolver(IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema),
            },
          },
        },
        '530': {
          description: 'TooManyDistributionsAssociatedToFieldLevelEncryptionConfig',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema),
            },
          },
        },
        '531': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '532': {
          description: 'TooManyDistributionsAssociatedToCachePolicy',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToCachePolicySchema) },
          },
        },
        '533': {
          description: 'TooManyDistributionsAssociatedToOriginAccessControl',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginAccessControlSchema),
            },
          },
        },
        '534': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '535': {
          description: 'TooManyDistributionsAssociatedToResponseHeadersPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToResponseHeadersPolicySchema),
            },
          },
        },
        '536': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '537': {
          description: 'TooManyDistributionsAssociatedToOriginRequestPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginRequestPolicySchema),
            },
          },
        },
        '538': {
          description: 'TooManyDistributionsAssociatedToKeyGroup',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToKeyGroupSchema) },
          },
        },
        '539': {
          description: 'TooManyKeyGroupsAssociatedToDistribution',
          content: {
            'text/xml': { schema: resolver(TooManyKeyGroupsAssociatedToDistributionSchema) },
          },
        },
        '540': {
          description: 'TrustedKeyGroupDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedKeyGroupDoesNotExistSchema) } },
        },
        '541': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '542': {
          description: 'RealtimeLogConfigOwnerMismatch',
          content: { 'text/xml': { schema: resolver(RealtimeLogConfigOwnerMismatchSchema) } },
        },
        '543': {
          description: 'ContinuousDeploymentPolicyInUse',
          content: { 'text/xml': { schema: resolver(ContinuousDeploymentPolicyInUseSchema) } },
        },
        '544': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
        '545': {
          description: 'InvalidDomainNameForOriginAccessControl',
          content: {
            'text/xml': { schema: resolver(InvalidDomainNameForOriginAccessControlSchema) },
          },
        },
      },
    }),
    validator('query', z.object({ WithTags: z.stringbool().pipe(z.literal(true)) })),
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
    '/2020-05-31/field-level-encryption',
    describeRoute({
      operationId: 'ListFieldLevelEncryptionConfigs2020_05_31',
      description:
        'List all field-level encryption configurations that have been created in CloudFront for this account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListFieldLevelEncryptionConfigsResultSchema) },
          },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/field-level-encryption',
    describeRoute({
      operationId: 'CreateFieldLevelEncryptionConfig2020_05_31',
      description: 'Create a new field-level encryption configuration.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateFieldLevelEncryptionConfigResultSchema) },
          },
        },
        '480': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'NoSuchFieldLevelEncryptionProfile',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionProfileSchema) } },
        },
        '483': {
          description: 'FieldLevelEncryptionConfigAlreadyExists',
          content: {
            'text/xml': { schema: resolver(FieldLevelEncryptionConfigAlreadyExistsSchema) },
          },
        },
        '484': {
          description: 'TooManyFieldLevelEncryptionConfigs',
          content: { 'text/xml': { schema: resolver(TooManyFieldLevelEncryptionConfigsSchema) } },
        },
        '485': {
          description: 'TooManyFieldLevelEncryptionQueryArgProfiles',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionQueryArgProfilesSchema) },
          },
        },
        '486': {
          description: 'TooManyFieldLevelEncryptionContentTypeProfiles',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionContentTypeProfilesSchema) },
          },
        },
        '487': {
          description: 'QueryArgProfileEmpty',
          content: { 'text/xml': { schema: resolver(QueryArgProfileEmptySchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/field-level-encryption-profile',
    describeRoute({
      operationId: 'ListFieldLevelEncryptionProfiles2020_05_31',
      description:
        'Request a list of field-level encryption profiles that have been created in CloudFront for this account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListFieldLevelEncryptionProfilesResultSchema) },
          },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/field-level-encryption-profile',
    describeRoute({
      operationId: 'CreateFieldLevelEncryptionProfile2020_05_31',
      description: 'Create a field-level encryption profile.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateFieldLevelEncryptionProfileResultSchema) },
          },
        },
        '480': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'NoSuchPublicKey',
          content: { 'text/xml': { schema: resolver(NoSuchPublicKeySchema) } },
        },
        '483': {
          description: 'FieldLevelEncryptionProfileAlreadyExists',
          content: {
            'text/xml': { schema: resolver(FieldLevelEncryptionProfileAlreadyExistsSchema) },
          },
        },
        '484': {
          description: 'FieldLevelEncryptionProfileSizeExceeded',
          content: {
            'text/xml': { schema: resolver(FieldLevelEncryptionProfileSizeExceededSchema) },
          },
        },
        '485': {
          description: 'TooManyFieldLevelEncryptionProfiles',
          content: { 'text/xml': { schema: resolver(TooManyFieldLevelEncryptionProfilesSchema) } },
        },
        '486': {
          description: 'TooManyFieldLevelEncryptionEncryptionEntities',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionEncryptionEntitiesSchema) },
          },
        },
        '487': {
          description: 'TooManyFieldLevelEncryptionFieldPatterns',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionFieldPatternsSchema) },
          },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/function',
    describeRoute({
      operationId: 'ListFunctions2020_05_31',
      description:
        '<p>Gets a list of all CloudFront functions in your Amazon Web Services account.</p> <p>You can optionally apply a filter to return only the functions that are in the specified stage, either <code>DEVELOPMENT</code> or <code>LIVE</code>.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListFunctionsResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional(),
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
    '/2020-05-31/function',
    describeRoute({
      operationId: 'CreateFunction2020_05_31',
      description:
        "<p>Creates a CloudFront function.</p> <p>To create a function, you provide the function code and some configuration information about the function. The response contains an Amazon Resource Name (ARN) that uniquely identifies the function.</p> <p>When you create a function, it's in the <code>DEVELOPMENT</code> stage. In this stage, you can test the function with <code>TestFunction</code>, and update it with <code>UpdateFunction</code>.</p> <p>When you're ready to use your function with a CloudFront distribution, use <code>PublishFunction</code> to copy the function from the <code>DEVELOPMENT</code> stage to <code>LIVE</code>. When it's live, you can attach the function to a distribution's cache behavior, using the function's ARN.</p>",
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateFunctionResultSchema) } },
        },
        '480': {
          description: 'TooManyFunctions',
          content: { 'text/xml': { schema: resolver(TooManyFunctionsSchema) } },
        },
        '481': {
          description: 'FunctionAlreadyExists',
          content: { 'text/xml': { schema: resolver(FunctionAlreadyExistsSchema) } },
        },
        '482': {
          description: 'FunctionSizeLimitExceeded',
          content: { 'text/xml': { schema: resolver(FunctionSizeLimitExceededSchema) } },
        },
        '483': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '484': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/distribution/:DistributionId/invalidation',
    describeRoute({
      operationId: 'ListInvalidations2020_05_31',
      description: 'Lists invalidation batches.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListInvalidationsResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ DistributionId: z.string() })),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/distribution/:DistributionId/invalidation',
    describeRoute({
      operationId: 'CreateInvalidation2020_05_31',
      description: 'Create a new invalidation.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateInvalidationResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '483': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '484': {
          description: 'BatchTooLarge',
          content: { 'text/xml': { schema: resolver(BatchTooLargeSchema) } },
        },
        '485': {
          description: 'TooManyInvalidationsInProgress',
          content: { 'text/xml': { schema: resolver(TooManyInvalidationsInProgressSchema) } },
        },
        '486': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
      },
    }),
    validator('param', z.object({ DistributionId: z.string() })),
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
    '/2020-05-31/key-group',
    describeRoute({
      operationId: 'ListKeyGroups2020_05_31',
      description:
        '<p>Gets a list of key groups.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListKeyGroupsResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/key-group',
    describeRoute({
      operationId: 'CreateKeyGroup2020_05_31',
      description:
        '<p>Creates a key group that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p> <p>To create a key group, you must specify at least one public key for the key group. After you create a key group, you can reference it from one or more cache behaviors. When you reference a key group in a cache behavior, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateKeyGroupResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'KeyGroupAlreadyExists',
          content: { 'text/xml': { schema: resolver(KeyGroupAlreadyExistsSchema) } },
        },
        '482': {
          description: 'TooManyKeyGroups',
          content: { 'text/xml': { schema: resolver(TooManyKeyGroupsSchema) } },
        },
        '483': {
          description: 'TooManyPublicKeysInKeyGroup',
          content: { 'text/xml': { schema: resolver(TooManyPublicKeysInKeyGroupSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription/',
    describeRoute({
      operationId: 'GetMonitoringSubscription2020_05_31',
      description:
        'Gets information about whether additional CloudWatch metrics are enabled for the specified CloudFront distribution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetMonitoringSubscriptionResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '482': {
          description: 'NoSuchMonitoringSubscription',
          content: { 'text/xml': { schema: resolver(NoSuchMonitoringSubscriptionSchema) } },
        },
        '483': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ DistributionId: z.string() })),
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
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription/',
    describeRoute({
      operationId: 'CreateMonitoringSubscription2020_05_31',
      description:
        '<p>Enables additional CloudWatch metrics for the specified CloudFront distribution. The additional metrics incur an additional cost.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/viewing-cloudfront-metrics.html#monitoring-console.distributions-additional">Viewing additional CloudFront distribution metrics</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateMonitoringSubscriptionResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '482': {
          description: 'MonitoringSubscriptionAlreadyExists',
          content: { 'text/xml': { schema: resolver(MonitoringSubscriptionAlreadyExistsSchema) } },
        },
        '483': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ DistributionId: z.string() })),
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
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription/',
    describeRoute({
      operationId: 'DeleteMonitoringSubscription2020_05_31',
      description:
        'Disables additional CloudWatch metrics for the specified CloudFront distribution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteMonitoringSubscriptionResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '482': {
          description: 'NoSuchMonitoringSubscription',
          content: { 'text/xml': { schema: resolver(NoSuchMonitoringSubscriptionSchema) } },
        },
        '483': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ DistributionId: z.string() })),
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
    '/2020-05-31/origin-access-control',
    describeRoute({
      operationId: 'ListOriginAccessControls2020_05_31',
      description:
        '<p>Gets the list of CloudFront origin access controls in this Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send another request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the next request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListOriginAccessControlsResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/origin-access-control',
    describeRoute({
      operationId: 'CreateOriginAccessControl2020_05_31',
      description:
        '<p>Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin.</p> <p>This makes it possible to block public access to the origin, allowing viewers (users) to access the origin\'s content only through CloudFront.</p> <p>For more information about using a CloudFront origin access control, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-origin.html">Restricting access to an Amazon Web Services origin</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateOriginAccessControlResultSchema) } },
        },
        '480': {
          description: 'OriginAccessControlAlreadyExists',
          content: { 'text/xml': { schema: resolver(OriginAccessControlAlreadyExistsSchema) } },
        },
        '481': {
          description: 'TooManyOriginAccessControls',
          content: { 'text/xml': { schema: resolver(TooManyOriginAccessControlsSchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/origin-request-policy',
    describeRoute({
      operationId: 'ListOriginRequestPolicies2020_05_31',
      description:
        '<p>Gets a list of origin request policies.</p> <p>You can optionally apply a filter to return only the managed policies created by Amazon Web Services, or only the custom policies created in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListOriginRequestPoliciesResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Type: z.enum(['managed', 'custom']).exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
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
    '/2020-05-31/origin-request-policy',
    describeRoute({
      operationId: 'CreateOriginRequestPolicy2020_05_31',
      description:
        '<p>Creates an origin request policy.</p> <p>After you create an origin request policy, you can attach it to one or more cache behaviors. When it\'s attached to a cache behavior, the origin request policy determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can\'t find a valid object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p> <p>For more information about origin request policies, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html">Controlling origin requests</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateOriginRequestPolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '483': {
          description: 'OriginRequestPolicyAlreadyExists',
          content: { 'text/xml': { schema: resolver(OriginRequestPolicyAlreadyExistsSchema) } },
        },
        '484': {
          description: 'TooManyOriginRequestPolicies',
          content: { 'text/xml': { schema: resolver(TooManyOriginRequestPoliciesSchema) } },
        },
        '485': {
          description: 'TooManyHeadersInOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInOriginRequestPolicySchema) } },
        },
        '486': {
          description: 'TooManyCookiesInOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(TooManyCookiesInOriginRequestPolicySchema) } },
        },
        '487': {
          description: 'TooManyQueryStringsInOriginRequestPolicy',
          content: {
            'text/xml': { schema: resolver(TooManyQueryStringsInOriginRequestPolicySchema) },
          },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/public-key',
    describeRoute({
      operationId: 'ListPublicKeys2020_05_31',
      description: 'List all public keys that have been added to CloudFront for this account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListPublicKeysResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/public-key',
    describeRoute({
      operationId: 'CreatePublicKey2020_05_31',
      description:
        'Uploads a public key to CloudFront that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreatePublicKeyResultSchema) } },
        },
        '480': {
          description: 'PublicKeyAlreadyExists',
          content: { 'text/xml': { schema: resolver(PublicKeyAlreadyExistsSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'TooManyPublicKeys',
          content: { 'text/xml': { schema: resolver(TooManyPublicKeysSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/realtime-log-config',
    describeRoute({
      operationId: 'ListRealtimeLogConfigs2020_05_31',
      description:
        '<p>Gets a list of real-time log configurations.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListRealtimeLogConfigsResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '482': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ MaxItems: z.string().exactOptional(), Marker: z.string().exactOptional() }),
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
    '/2020-05-31/realtime-log-config',
    describeRoute({
      operationId: 'CreateRealtimeLogConfig2020_05_31',
      description:
        '<p>Creates a real-time log configuration.</p> <p>After you create a real-time log configuration, you can attach it to one or more cache behaviors to send real-time log data to the specified Amazon Kinesis data stream.</p> <p>For more information about real-time log configurations, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateRealtimeLogConfigResultSchema) } },
        },
        '480': {
          description: 'RealtimeLogConfigAlreadyExists',
          content: { 'text/xml': { schema: resolver(RealtimeLogConfigAlreadyExistsSchema) } },
        },
        '481': {
          description: 'TooManyRealtimeLogConfigs',
          content: { 'text/xml': { schema: resolver(TooManyRealtimeLogConfigsSchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '483': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/response-headers-policy',
    describeRoute({
      operationId: 'ListResponseHeadersPolicies2020_05_31',
      description:
        '<p>Gets a list of response headers policies.</p> <p>You can optionally apply a filter to get only the managed policies created by Amazon Web Services, or only the custom policies created in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListResponseHeadersPoliciesResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Type: z.enum(['managed', 'custom']).exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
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
    '/2020-05-31/response-headers-policy',
    describeRoute({
      operationId: 'CreateResponseHeadersPolicy2020_05_31',
      description:
        '<p>Creates a response headers policy.</p> <p>A response headers policy contains information about a set of HTTP headers. To create a response headers policy, you provide some metadata about the policy and a set of configurations that specify the headers.</p> <p>After you create a response headers policy, you can use its ID to attach it to one or more cache behaviors in a CloudFront distribution. When it\'s attached to a cache behavior, the response headers policy affects the HTTP headers that CloudFront includes in HTTP responses to requests that match the cache behavior. CloudFront adds or removes response headers according to the configuration of the response headers policy.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html">Adding or removing HTTP headers in CloudFront responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateResponseHeadersPolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '483': {
          description: 'ResponseHeadersPolicyAlreadyExists',
          content: { 'text/xml': { schema: resolver(ResponseHeadersPolicyAlreadyExistsSchema) } },
        },
        '484': {
          description: 'TooManyResponseHeadersPolicies',
          content: { 'text/xml': { schema: resolver(TooManyResponseHeadersPoliciesSchema) } },
        },
        '485': {
          description: 'TooManyCustomHeadersInResponseHeadersPolicy',
          content: {
            'text/xml': { schema: resolver(TooManyCustomHeadersInResponseHeadersPolicySchema) },
          },
        },
        '486': {
          description: 'TooLongCSPInResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(TooLongCSPInResponseHeadersPolicySchema) } },
        },
        '487': {
          description: 'TooManyRemoveHeadersInResponseHeadersPolicy',
          content: {
            'text/xml': { schema: resolver(TooManyRemoveHeadersInResponseHeadersPolicySchema) },
          },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/streaming-distribution',
    describeRoute({
      operationId: 'ListStreamingDistributions2020_05_31',
      description: 'List streaming distributions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListStreamingDistributionsResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/streaming-distribution',
    describeRoute({
      operationId: 'CreateStreamingDistribution2020_05_31',
      description:
        'This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, <a href="http://forums.aws.amazon.com/ann.jspa?annID=7356">read the announcement</a> on the Amazon CloudFront discussion forum.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateStreamingDistributionResultSchema) } },
        },
        '480': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '481': {
          description: 'StreamingDistributionAlreadyExists',
          content: { 'text/xml': { schema: resolver(StreamingDistributionAlreadyExistsSchema) } },
        },
        '482': {
          description: 'InvalidOrigin',
          content: { 'text/xml': { schema: resolver(InvalidOriginSchema) } },
        },
        '483': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '484': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '485': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '486': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '487': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '488': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '489': {
          description: 'TooManyStreamingDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyStreamingDistributionCNAMEsSchema) } },
        },
        '490': {
          description: 'TooManyStreamingDistributions',
          content: { 'text/xml': { schema: resolver(TooManyStreamingDistributionsSchema) } },
        },
        '491': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '492': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-05-31/streaming-distribution#WithTags',
    describeRoute({
      operationId: 'CreateStreamingDistributionWithTags2020_05_31',
      description:
        'This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, <a href="http://forums.aws.amazon.com/ann.jspa?annID=7356">read the announcement</a> on the Amazon CloudFront discussion forum.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateStreamingDistributionWithTagsResultSchema) },
          },
        },
        '480': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '481': {
          description: 'StreamingDistributionAlreadyExists',
          content: { 'text/xml': { schema: resolver(StreamingDistributionAlreadyExistsSchema) } },
        },
        '482': {
          description: 'InvalidOrigin',
          content: { 'text/xml': { schema: resolver(InvalidOriginSchema) } },
        },
        '483': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '484': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '485': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '486': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '487': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '488': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '489': {
          description: 'TooManyStreamingDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyStreamingDistributionCNAMEsSchema) } },
        },
        '490': {
          description: 'TooManyStreamingDistributions',
          content: { 'text/xml': { schema: resolver(TooManyStreamingDistributionsSchema) } },
        },
        '491': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '492': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '493': {
          description: 'InvalidTagging',
          content: { 'text/xml': { schema: resolver(InvalidTaggingSchema) } },
        },
      },
    }),
    validator('query', z.object({ WithTags: z.stringbool().pipe(z.literal(true)) })),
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
    '/2020-05-31/cache-policy/:Id',
    describeRoute({
      operationId: 'GetCachePolicy2020_05_31',
      description:
        "<p>Gets a cache policy, including the following metadata:</p> <ul> <li> <p>The policy's identifier.</p> </li> <li> <p>The date and time when the policy was last modified.</p> </li> </ul> <p>To get a cache policy, you must provide the policy's identifier. If the cache policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the cache policy is not attached to a cache behavior, you can get the identifier using <code>ListCachePolicies</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetCachePolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/cache-policy/:Id',
    describeRoute({
      operationId: 'UpdateCachePolicy2020_05_31',
      description:
        "<p>Updates a cache policy configuration.</p> <p>When you update a cache policy configuration, all the fields are updated with the values provided in the request. You cannot update some fields independent of others. To update a cache policy configuration:</p> <ol> <li> <p>Use <code>GetCachePolicyConfig</code> to get the current configuration.</p> </li> <li> <p>Locally modify the fields in the cache policy configuration that you want to update.</p> </li> <li> <p>Call <code>UpdateCachePolicy</code> by providing the entire cache policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateCachePolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '482': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '483': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '484': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '485': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '486': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '487': {
          description: 'CachePolicyAlreadyExists',
          content: { 'text/xml': { schema: resolver(CachePolicyAlreadyExistsSchema) } },
        },
        '488': {
          description: 'TooManyHeadersInCachePolicy',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInCachePolicySchema) } },
        },
        '489': {
          description: 'TooManyCookiesInCachePolicy',
          content: { 'text/xml': { schema: resolver(TooManyCookiesInCachePolicySchema) } },
        },
        '490': {
          description: 'TooManyQueryStringsInCachePolicy',
          content: { 'text/xml': { schema: resolver(TooManyQueryStringsInCachePolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-05-31/cache-policy/:Id',
    describeRoute({
      operationId: 'DeleteCachePolicy2020_05_31',
      description:
        "<p>Deletes a cache policy.</p> <p>You cannot delete a cache policy if it's attached to a cache behavior. First update your distributions to remove the cache policy from all cache behaviors, then delete the cache policy.</p> <p>To delete a cache policy, you must provide the policy's identifier and version. To get these values, you can use <code>ListCachePolicies</code> or <code>GetCachePolicy</code>.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'IllegalDelete',
          content: { 'text/xml': { schema: resolver(IllegalDeleteSchema) } },
        },
        '485': {
          description: 'CachePolicyInUse',
          content: { 'text/xml': { schema: resolver(CachePolicyInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/origin-access-identity/cloudfront/:Id',
    describeRoute({
      operationId: 'GetCloudFrontOriginAccessIdentity2020_05_31',
      description: 'Get the information about an origin access identity.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetCloudFrontOriginAccessIdentityResultSchema) },
          },
        },
        '480': {
          description: 'NoSuchCloudFrontOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(NoSuchCloudFrontOriginAccessIdentitySchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/origin-access-identity/cloudfront/:Id',
    describeRoute({
      operationId: 'DeleteCloudFrontOriginAccessIdentity2020_05_31',
      description: 'Delete an origin access identity.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchCloudFrontOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(NoSuchCloudFrontOriginAccessIdentitySchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'CloudFrontOriginAccessIdentityInUse',
          content: { 'text/xml': { schema: resolver(CloudFrontOriginAccessIdentityInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/continuous-deployment-policy/:Id',
    describeRoute({
      operationId: 'GetContinuousDeploymentPolicy2020_05_31',
      description:
        "Gets a continuous deployment policy, including metadata (the policy's identifier and the date and time when the policy was last modified).",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetContinuousDeploymentPolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/continuous-deployment-policy/:Id',
    describeRoute({
      operationId: 'UpdateContinuousDeploymentPolicy2020_05_31',
      description:
        "<p>Updates a continuous deployment policy. You can update a continuous deployment policy to enable or disable it, to change the percentage of traffic that it sends to the staging distribution, or to change the staging distribution that it sends traffic to.</p> <p>When you update a continuous deployment policy configuration, all the fields are updated with the values that are provided in the request. You cannot update some fields independent of others. To update a continuous deployment policy configuration:</p> <ol> <li> <p>Use <code>GetContinuousDeploymentPolicyConfig</code> to get the current configuration.</p> </li> <li> <p>Locally modify the fields in the continuous deployment policy configuration that you want to update.</p> </li> <li> <p>Use <code>UpdateContinuousDeploymentPolicy</code>, providing the entire continuous deployment policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(UpdateContinuousDeploymentPolicyResultSchema) },
          },
        },
        '480': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '483': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '484': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '485': {
          description: 'StagingDistributionInUse',
          content: { 'text/xml': { schema: resolver(StagingDistributionInUseSchema) } },
        },
        '486': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-05-31/continuous-deployment-policy/:Id',
    describeRoute({
      operationId: 'DeleteContinuousDeploymentPolicy2020_05_31',
      description:
        "<p>Deletes a continuous deployment policy.</p> <p>You cannot delete a continuous deployment policy that's attached to a primary distribution. First update your distribution to remove the continuous deployment policy, then you can delete the policy.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'ContinuousDeploymentPolicyInUse',
          content: { 'text/xml': { schema: resolver(ContinuousDeploymentPolicyInUseSchema) } },
        },
        '485': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/distribution/:Id',
    describeRoute({
      operationId: 'GetDistribution2020_05_31',
      description: 'Get the information about a distribution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetDistributionResultSchema) } },
        },
        '480': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/distribution/:Id',
    describeRoute({
      operationId: 'DeleteDistribution2020_05_31',
      description: 'Delete a distribution.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'DistributionNotDisabled',
          content: { 'text/xml': { schema: resolver(DistributionNotDisabledSchema) } },
        },
        '482': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '483': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '484': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/field-level-encryption/:Id',
    describeRoute({
      operationId: 'GetFieldLevelEncryption2020_05_31',
      description: 'Get the field-level encryption configuration information.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetFieldLevelEncryptionResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/field-level-encryption/:Id',
    describeRoute({
      operationId: 'DeleteFieldLevelEncryptionConfig2020_05_31',
      description: 'Remove a field-level encryption configuration.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'FieldLevelEncryptionConfigInUse',
          content: { 'text/xml': { schema: resolver(FieldLevelEncryptionConfigInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/field-level-encryption-profile/:Id',
    describeRoute({
      operationId: 'GetFieldLevelEncryptionProfile2020_05_31',
      description: 'Get the field-level encryption profile information.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetFieldLevelEncryptionProfileResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchFieldLevelEncryptionProfile',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionProfileSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/field-level-encryption-profile/:Id',
    describeRoute({
      operationId: 'DeleteFieldLevelEncryptionProfile2020_05_31',
      description: 'Remove a field-level encryption profile.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchFieldLevelEncryptionProfile',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionProfileSchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'FieldLevelEncryptionProfileInUse',
          content: { 'text/xml': { schema: resolver(FieldLevelEncryptionProfileInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2020-05-31/function/:Name#If-Match',
    describeRoute({
      operationId: 'UpdateFunction2020_05_31',
      description:
        "<p>Updates a CloudFront function.</p> <p>You can update a function's code or the comment that describes the function. You cannot update a function's name.</p> <p>To update a function, you provide the function's name and version (<code>ETag</code> value) along with the updated function code. To get the name and version, you can use <code>ListFunctions</code> and <code>DescribeFunction</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateFunctionResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchFunctionExists',
          content: { 'text/xml': { schema: resolver(NoSuchFunctionExistsSchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'FunctionSizeLimitExceeded',
          content: { 'text/xml': { schema: resolver(FunctionSizeLimitExceededSchema) } },
        },
        '485': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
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
        'if-match': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-05-31/function/:Name#If-Match',
    describeRoute({
      operationId: 'DeleteFunction2020_05_31',
      description:
        "<p>Deletes a CloudFront function.</p> <p>You cannot delete a function if it's associated with a cache behavior. First, update your distributions to remove the function association from all cache behaviors, then delete the function.</p> <p>To delete a function, you must provide the function's name and version (<code>ETag</code> value). To get these values, you can use <code>ListFunctions</code> and <code>DescribeFunction</code>.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '481': {
          description: 'NoSuchFunctionExists',
          content: { 'text/xml': { schema: resolver(NoSuchFunctionExistsSchema) } },
        },
        '482': {
          description: 'FunctionInUse',
          content: { 'text/xml': { schema: resolver(FunctionInUseSchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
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
        'if-match': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/key-group/:Id',
    describeRoute({
      operationId: 'GetKeyGroup2020_05_31',
      description:
        "<p>Gets a key group, including the date and time when the key group was last modified.</p> <p>To get a key group, you must provide the key group's identifier. If the key group is referenced in a distribution's cache behavior, you can get the key group's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the key group is not referenced in a cache behavior, you can get the identifier using <code>ListKeyGroups</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetKeyGroupResultSchema) } },
        },
        '480': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/key-group/:Id',
    describeRoute({
      operationId: 'UpdateKeyGroup2020_05_31',
      description:
        "<p>Updates a key group.</p> <p>When you update a key group, all the fields are updated with the values provided in the request. You cannot update some fields independent of others. To update a key group:</p> <ol> <li> <p>Get the current key group with <code>GetKeyGroup</code> or <code>GetKeyGroupConfig</code>.</p> </li> <li> <p>Locally modify the fields in the key group that you want to update. For example, add or remove public key IDs.</p> </li> <li> <p>Call <code>UpdateKeyGroup</code> with the entire key group object, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateKeyGroupResultSchema) } },
        },
        '480': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '481': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
        '482': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '483': {
          description: 'KeyGroupAlreadyExists',
          content: { 'text/xml': { schema: resolver(KeyGroupAlreadyExistsSchema) } },
        },
        '484': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '485': {
          description: 'TooManyPublicKeysInKeyGroup',
          content: { 'text/xml': { schema: resolver(TooManyPublicKeysInKeyGroupSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-05-31/key-group/:Id',
    describeRoute({
      operationId: 'DeleteKeyGroup2020_05_31',
      description:
        "<p>Deletes a key group.</p> <p>You cannot delete a key group that is referenced in a cache behavior. First update your distributions to remove the key group from all cache behaviors, then delete the key group.</p> <p>To delete a key group, you must provide the key group's identifier and version. To get these values, use <code>ListKeyGroups</code> followed by <code>GetKeyGroup</code> or <code>GetKeyGroupConfig</code>.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '481': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
        '482': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '483': {
          description: 'ResourceInUse',
          content: { 'text/xml': { schema: resolver(ResourceInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/origin-access-control/:Id',
    describeRoute({
      operationId: 'GetOriginAccessControl2020_05_31',
      description: 'Gets a CloudFront origin access control, including its unique identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetOriginAccessControlResultSchema) } },
        },
        '480': {
          description: 'NoSuchOriginAccessControl',
          content: { 'text/xml': { schema: resolver(NoSuchOriginAccessControlSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/origin-access-control/:Id',
    describeRoute({
      operationId: 'DeleteOriginAccessControl2020_05_31',
      description:
        "<p>Deletes a CloudFront origin access control.</p> <p>You cannot delete an origin access control if it's in use. First, update all distributions to remove the origin access control from all origins, then delete the origin access control.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchOriginAccessControl',
          content: { 'text/xml': { schema: resolver(NoSuchOriginAccessControlSchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'OriginAccessControlInUse',
          content: { 'text/xml': { schema: resolver(OriginAccessControlInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/origin-request-policy/:Id',
    describeRoute({
      operationId: 'GetOriginRequestPolicy2020_05_31',
      description:
        "<p>Gets an origin request policy, including the following metadata:</p> <ul> <li> <p>The policy's identifier.</p> </li> <li> <p>The date and time when the policy was last modified.</p> </li> </ul> <p>To get an origin request policy, you must provide the policy's identifier. If the origin request policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the origin request policy is not attached to a cache behavior, you can get the identifier using <code>ListOriginRequestPolicies</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetOriginRequestPolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/origin-request-policy/:Id',
    describeRoute({
      operationId: 'UpdateOriginRequestPolicy2020_05_31',
      description:
        "<p>Updates an origin request policy configuration.</p> <p>When you update an origin request policy configuration, all the fields are updated with the values provided in the request. You cannot update some fields independent of others. To update an origin request policy configuration:</p> <ol> <li> <p>Use <code>GetOriginRequestPolicyConfig</code> to get the current configuration.</p> </li> <li> <p>Locally modify the fields in the origin request policy configuration that you want to update.</p> </li> <li> <p>Call <code>UpdateOriginRequestPolicy</code> by providing the entire origin request policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateOriginRequestPolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '482': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '483': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '484': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '485': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '486': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '487': {
          description: 'OriginRequestPolicyAlreadyExists',
          content: { 'text/xml': { schema: resolver(OriginRequestPolicyAlreadyExistsSchema) } },
        },
        '488': {
          description: 'TooManyHeadersInOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInOriginRequestPolicySchema) } },
        },
        '489': {
          description: 'TooManyCookiesInOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(TooManyCookiesInOriginRequestPolicySchema) } },
        },
        '490': {
          description: 'TooManyQueryStringsInOriginRequestPolicy',
          content: {
            'text/xml': { schema: resolver(TooManyQueryStringsInOriginRequestPolicySchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-05-31/origin-request-policy/:Id',
    describeRoute({
      operationId: 'DeleteOriginRequestPolicy2020_05_31',
      description:
        "<p>Deletes an origin request policy.</p> <p>You cannot delete an origin request policy if it's attached to any cache behaviors. First update your distributions to remove the origin request policy from all cache behaviors, then delete the origin request policy.</p> <p>To delete an origin request policy, you must provide the policy's identifier and version. To get the identifier, you can use <code>ListOriginRequestPolicies</code> or <code>GetOriginRequestPolicy</code>.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'IllegalDelete',
          content: { 'text/xml': { schema: resolver(IllegalDeleteSchema) } },
        },
        '485': {
          description: 'OriginRequestPolicyInUse',
          content: { 'text/xml': { schema: resolver(OriginRequestPolicyInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/public-key/:Id',
    describeRoute({
      operationId: 'GetPublicKey2020_05_31',
      description: 'Gets a public key.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetPublicKeyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchPublicKey',
          content: { 'text/xml': { schema: resolver(NoSuchPublicKeySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/public-key/:Id',
    describeRoute({
      operationId: 'DeletePublicKey2020_05_31',
      description: 'Remove a public key you previously added to CloudFront.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'PublicKeyInUse',
          content: { 'text/xml': { schema: resolver(PublicKeyInUseSchema) } },
        },
        '482': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '483': {
          description: 'NoSuchPublicKey',
          content: { 'text/xml': { schema: resolver(NoSuchPublicKeySchema) } },
        },
        '484': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-05-31/delete-realtime-log-config/',
    describeRoute({
      operationId: 'DeleteRealtimeLogConfig2020_05_31',
      description:
        "<p>Deletes a real-time log configuration.</p> <p>You cannot delete a real-time log configuration if it's attached to a cache behavior. First update your distributions to remove the real-time log configuration from all cache behaviors, then delete the real-time log configuration.</p> <p>To delete a real-time log configuration, you can provide the configuration's name or its Amazon Resource Name (ARN). You must provide at least one. If you provide both, CloudFront uses the name to identify the real-time log configuration to delete.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '481': {
          description: 'RealtimeLogConfigInUse',
          content: { 'text/xml': { schema: resolver(RealtimeLogConfigInUseSchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '483': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/response-headers-policy/:Id',
    describeRoute({
      operationId: 'GetResponseHeadersPolicy2020_05_31',
      description:
        "<p>Gets a response headers policy, including metadata (the policy's identifier and the date and time when the policy was last modified).</p> <p>To get a response headers policy, you must provide the policy's identifier. If the response headers policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the response headers policy is not attached to a cache behavior, you can get the identifier using <code>ListResponseHeadersPolicies</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetResponseHeadersPolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/response-headers-policy/:Id',
    describeRoute({
      operationId: 'UpdateResponseHeadersPolicy2020_05_31',
      description:
        "<p>Updates a response headers policy.</p> <p>When you update a response headers policy, the entire policy is replaced. You cannot update some policy fields independent of others. To update a response headers policy configuration:</p> <ol> <li> <p>Use <code>GetResponseHeadersPolicyConfig</code> to get the current policy's configuration.</p> </li> <li> <p>Modify the fields in the response headers policy configuration that you want to update.</p> </li> <li> <p>Call <code>UpdateResponseHeadersPolicy</code>, providing the entire response headers policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateResponseHeadersPolicyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '482': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '483': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '484': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '485': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '486': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '487': {
          description: 'ResponseHeadersPolicyAlreadyExists',
          content: { 'text/xml': { schema: resolver(ResponseHeadersPolicyAlreadyExistsSchema) } },
        },
        '488': {
          description: 'TooManyCustomHeadersInResponseHeadersPolicy',
          content: {
            'text/xml': { schema: resolver(TooManyCustomHeadersInResponseHeadersPolicySchema) },
          },
        },
        '489': {
          description: 'TooLongCSPInResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(TooLongCSPInResponseHeadersPolicySchema) } },
        },
        '490': {
          description: 'TooManyRemoveHeadersInResponseHeadersPolicy',
          content: {
            'text/xml': { schema: resolver(TooManyRemoveHeadersInResponseHeadersPolicySchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-05-31/response-headers-policy/:Id',
    describeRoute({
      operationId: 'DeleteResponseHeadersPolicy2020_05_31',
      description:
        "<p>Deletes a response headers policy.</p> <p>You cannot delete a response headers policy if it's attached to a cache behavior. First update your distributions to remove the response headers policy from all cache behaviors, then delete the response headers policy.</p> <p>To delete a response headers policy, you must provide the policy's identifier and version. To get these values, you can use <code>ListResponseHeadersPolicies</code> or <code>GetResponseHeadersPolicy</code>.</p>",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'IllegalDelete',
          content: { 'text/xml': { schema: resolver(IllegalDeleteSchema) } },
        },
        '485': {
          description: 'ResponseHeadersPolicyInUse',
          content: { 'text/xml': { schema: resolver(ResponseHeadersPolicyInUseSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/streaming-distribution/:Id',
    describeRoute({
      operationId: 'GetStreamingDistribution2020_05_31',
      description:
        'Gets information about a specified RTMP distribution, including the distribution configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStreamingDistributionResultSchema) } },
        },
        '480': {
          description: 'NoSuchStreamingDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchStreamingDistributionSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/streaming-distribution/:Id',
    describeRoute({
      operationId: 'DeleteStreamingDistribution2020_05_31',
      description:
        '<p>Delete a streaming distribution. To delete an RTMP distribution using the CloudFront API, perform the following steps.</p> <p> <b>To delete an RTMP distribution using the CloudFront API</b>:</p> <ol> <li> <p>Disable the RTMP distribution.</p> </li> <li> <p>Submit a <code>GET Streaming Distribution Config</code> request to get the current configuration and the <code>Etag</code> header for the distribution. </p> </li> <li> <p>Update the XML document that was returned in the response to your <code>GET Streaming Distribution Config</code> request to change the value of <code>Enabled</code> to <code>false</code>.</p> </li> <li> <p>Submit a <code>PUT Streaming Distribution Config</code> request to update the configuration for your distribution. In the request body, include the XML document that you updated in Step 3. Then set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Streaming Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to the <code>PUT Streaming Distribution Config</code> request to confirm that the distribution was successfully disabled.</p> </li> <li> <p>Submit a <code>GET Streaming Distribution Config</code> request to confirm that your changes have propagated. When propagation is complete, the value of <code>Status</code> is <code>Deployed</code>.</p> </li> <li> <p>Submit a <code>DELETE Streaming Distribution</code> request. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Streaming Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to your <code>DELETE Streaming Distribution</code> request to confirm that the distribution was successfully deleted.</p> </li> </ol> <p>For information about deleting a distribution using the CloudFront console, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html">Deleting a Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'StreamingDistributionNotDisabled',
          content: { 'text/xml': { schema: resolver(StreamingDistributionNotDisabledSchema) } },
        },
        '482': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '483': {
          description: 'NoSuchStreamingDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchStreamingDistributionSchema) } },
        },
        '484': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/function/:Name/describe',
    describeRoute({
      operationId: 'DescribeFunction2020_05_31',
      description:
        "<p>Gets configuration information and metadata about a CloudFront function, but not the function's code. To get a function's code, use <code>GetFunction</code>.</p> <p>To get configuration information and metadata about a function, you must provide the function's name and stage. To get these values, you can use <code>ListFunctions</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeFunctionResultSchema) } },
        },
        '480': {
          description: 'NoSuchFunctionExists',
          content: { 'text/xml': { schema: resolver(NoSuchFunctionExistsSchema) } },
        },
        '481': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
    validator('query', z.object({ Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional() })),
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
    '/2020-05-31/cache-policy/:Id/config',
    describeRoute({
      operationId: 'GetCachePolicyConfig2020_05_31',
      description:
        "<p>Gets a cache policy configuration.</p> <p>To get a cache policy configuration, you must provide the policy's identifier. If the cache policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the cache policy is not attached to a cache behavior, you can get the identifier using <code>ListCachePolicies</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetCachePolicyConfigResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/origin-access-identity/cloudfront/:Id/config',
    describeRoute({
      operationId: 'GetCloudFrontOriginAccessIdentityConfig2020_05_31',
      description: 'Get the configuration information about an origin access identity.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetCloudFrontOriginAccessIdentityConfigResultSchema) },
          },
        },
        '480': {
          description: 'NoSuchCloudFrontOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(NoSuchCloudFrontOriginAccessIdentitySchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/origin-access-identity/cloudfront/:Id/config',
    describeRoute({
      operationId: 'UpdateCloudFrontOriginAccessIdentity2020_05_31',
      description: 'Update an origin access identity.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(UpdateCloudFrontOriginAccessIdentityResultSchema) },
          },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '482': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '483': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '484': {
          description: 'NoSuchCloudFrontOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(NoSuchCloudFrontOriginAccessIdentitySchema) } },
        },
        '485': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '486': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '487': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/continuous-deployment-policy/:Id/config',
    describeRoute({
      operationId: 'GetContinuousDeploymentPolicyConfig2020_05_31',
      description: 'Gets configuration information about a continuous deployment policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetContinuousDeploymentPolicyConfigResultSchema) },
          },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/distribution/:Id/config',
    describeRoute({
      operationId: 'GetDistributionConfig2020_05_31',
      description: 'Get the configuration information about a distribution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetDistributionConfigResultSchema) } },
        },
        '480': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/distribution/:Id/config',
    describeRoute({
      operationId: 'UpdateDistribution2020_05_31',
      description:
        "<p>Updates the configuration for a CloudFront distribution.</p> <p>The update process includes getting the current distribution configuration, updating it to make your changes, and then submitting an <code>UpdateDistribution</code> request to make the updates.</p> <p> <b>To update a web distribution using the CloudFront API</b> </p> <ol> <li> <p>Use <code>GetDistributionConfig</code> to get the current configuration, including the version identifier (<code>ETag</code>).</p> </li> <li> <p>Update the distribution configuration that was returned in the response. Note the following important requirements and restrictions:</p> <ul> <li> <p>You must rename the <code>ETag</code> field to <code>IfMatch</code>, leaving the value unchanged. (Set the value of <code>IfMatch</code> to the value of <code>ETag</code>, then remove the <code>ETag</code> field.)</p> </li> <li> <p>You can't change the value of <code>CallerReference</code>.</p> </li> </ul> </li> <li> <p>Submit an <code>UpdateDistribution</code> request, providing the distribution configuration. The new configuration replaces the existing configuration. The values that you specify in an <code>UpdateDistribution</code> request are not merged into your existing configuration. Make sure to include all fields: the ones that you modified and also the ones that you didn't.</p> </li> </ol>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateDistributionResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '482': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '483': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '484': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '485': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '486': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '487': {
          description: 'TooManyDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyDistributionCNAMEsSchema) } },
        },
        '488': {
          description: 'InvalidDefaultRootObject',
          content: { 'text/xml': { schema: resolver(InvalidDefaultRootObjectSchema) } },
        },
        '489': {
          description: 'InvalidRelativePath',
          content: { 'text/xml': { schema: resolver(InvalidRelativePathSchema) } },
        },
        '490': {
          description: 'InvalidErrorCode',
          content: { 'text/xml': { schema: resolver(InvalidErrorCodeSchema) } },
        },
        '491': {
          description: 'InvalidResponseCode',
          content: { 'text/xml': { schema: resolver(InvalidResponseCodeSchema) } },
        },
        '492': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '493': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '494': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '495': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '496': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '497': {
          description: 'InvalidViewerCertificate',
          content: { 'text/xml': { schema: resolver(InvalidViewerCertificateSchema) } },
        },
        '498': {
          description: 'InvalidMinimumProtocolVersion',
          content: { 'text/xml': { schema: resolver(InvalidMinimumProtocolVersionSchema) } },
        },
        '499': {
          description: 'InvalidRequiredProtocol',
          content: { 'text/xml': { schema: resolver(InvalidRequiredProtocolSchema) } },
        },
        '500': {
          description: 'NoSuchOrigin',
          content: { 'text/xml': { schema: resolver(NoSuchOriginSchema) } },
        },
        '501': {
          description: 'TooManyOrigins',
          content: { 'text/xml': { schema: resolver(TooManyOriginsSchema) } },
        },
        '502': {
          description: 'TooManyOriginGroupsPerDistribution',
          content: { 'text/xml': { schema: resolver(TooManyOriginGroupsPerDistributionSchema) } },
        },
        '503': {
          description: 'TooManyCacheBehaviors',
          content: { 'text/xml': { schema: resolver(TooManyCacheBehaviorsSchema) } },
        },
        '504': {
          description: 'TooManyCookieNamesInWhiteList',
          content: { 'text/xml': { schema: resolver(TooManyCookieNamesInWhiteListSchema) } },
        },
        '505': {
          description: 'InvalidForwardCookies',
          content: { 'text/xml': { schema: resolver(InvalidForwardCookiesSchema) } },
        },
        '506': {
          description: 'TooManyHeadersInForwardedValues',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInForwardedValuesSchema) } },
        },
        '507': {
          description: 'InvalidHeadersForS3Origin',
          content: { 'text/xml': { schema: resolver(InvalidHeadersForS3OriginSchema) } },
        },
        '508': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '509': {
          description: 'TooManyCertificates',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesSchema) } },
        },
        '510': {
          description: 'InvalidLocationCode',
          content: { 'text/xml': { schema: resolver(InvalidLocationCodeSchema) } },
        },
        '511': {
          description: 'InvalidGeoRestrictionParameter',
          content: { 'text/xml': { schema: resolver(InvalidGeoRestrictionParameterSchema) } },
        },
        '512': {
          description: 'InvalidTTLOrder',
          content: { 'text/xml': { schema: resolver(InvalidTTLOrderSchema) } },
        },
        '513': {
          description: 'InvalidWebACLId',
          content: { 'text/xml': { schema: resolver(InvalidWebACLIdSchema) } },
        },
        '514': {
          description: 'TooManyOriginCustomHeaders',
          content: { 'text/xml': { schema: resolver(TooManyOriginCustomHeadersSchema) } },
        },
        '515': {
          description: 'TooManyQueryStringParameters',
          content: { 'text/xml': { schema: resolver(TooManyQueryStringParametersSchema) } },
        },
        '516': {
          description: 'InvalidQueryStringParameters',
          content: { 'text/xml': { schema: resolver(InvalidQueryStringParametersSchema) } },
        },
        '517': {
          description: 'TooManyDistributionsWithLambdaAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithLambdaAssociationsSchema) },
          },
        },
        '518': {
          description: 'TooManyDistributionsWithSingleFunctionARN',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithSingleFunctionARNSchema) },
          },
        },
        '519': {
          description: 'TooManyLambdaFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyLambdaFunctionAssociationsSchema) } },
        },
        '520': {
          description: 'InvalidLambdaFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidLambdaFunctionAssociationSchema) } },
        },
        '521': {
          description: 'TooManyDistributionsWithFunctionAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithFunctionAssociationsSchema) },
          },
        },
        '522': {
          description: 'TooManyFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyFunctionAssociationsSchema) } },
        },
        '523': {
          description: 'InvalidFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidFunctionAssociationSchema) } },
        },
        '524': {
          description: 'InvalidOriginReadTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginReadTimeoutSchema) } },
        },
        '525': {
          description: 'InvalidOriginKeepaliveTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginKeepaliveTimeoutSchema) } },
        },
        '526': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
        '527': {
          description: 'IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior',
          content: {
            'text/xml': {
              schema: resolver(IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema),
            },
          },
        },
        '528': {
          description: 'TooManyDistributionsAssociatedToFieldLevelEncryptionConfig',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema),
            },
          },
        },
        '529': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '530': {
          description: 'TooManyDistributionsAssociatedToCachePolicy',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToCachePolicySchema) },
          },
        },
        '531': {
          description: 'TooManyDistributionsAssociatedToOriginAccessControl',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginAccessControlSchema),
            },
          },
        },
        '532': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '533': {
          description: 'TooManyDistributionsAssociatedToResponseHeadersPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToResponseHeadersPolicySchema),
            },
          },
        },
        '534': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '535': {
          description: 'TooManyDistributionsAssociatedToOriginRequestPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginRequestPolicySchema),
            },
          },
        },
        '536': {
          description: 'TooManyDistributionsAssociatedToKeyGroup',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToKeyGroupSchema) },
          },
        },
        '537': {
          description: 'TooManyKeyGroupsAssociatedToDistribution',
          content: {
            'text/xml': { schema: resolver(TooManyKeyGroupsAssociatedToDistributionSchema) },
          },
        },
        '538': {
          description: 'TrustedKeyGroupDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedKeyGroupDoesNotExistSchema) } },
        },
        '539': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '540': {
          description: 'RealtimeLogConfigOwnerMismatch',
          content: { 'text/xml': { schema: resolver(RealtimeLogConfigOwnerMismatchSchema) } },
        },
        '541': {
          description: 'ContinuousDeploymentPolicyInUse',
          content: { 'text/xml': { schema: resolver(ContinuousDeploymentPolicyInUseSchema) } },
        },
        '542': {
          description: 'NoSuchContinuousDeploymentPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchContinuousDeploymentPolicySchema) } },
        },
        '543': {
          description: 'StagingDistributionInUse',
          content: { 'text/xml': { schema: resolver(StagingDistributionInUseSchema) } },
        },
        '544': {
          description: 'IllegalOriginAccessConfiguration',
          content: { 'text/xml': { schema: resolver(IllegalOriginAccessConfigurationSchema) } },
        },
        '545': {
          description: 'InvalidDomainNameForOriginAccessControl',
          content: {
            'text/xml': { schema: resolver(InvalidDomainNameForOriginAccessControlSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/field-level-encryption/:Id/config',
    describeRoute({
      operationId: 'GetFieldLevelEncryptionConfig2020_05_31',
      description: 'Get the field-level encryption configuration information.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetFieldLevelEncryptionConfigResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/field-level-encryption/:Id/config',
    describeRoute({
      operationId: 'UpdateFieldLevelEncryptionConfig2020_05_31',
      description: 'Update a field-level encryption configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(UpdateFieldLevelEncryptionConfigResultSchema) },
          },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '482': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '483': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '484': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '485': {
          description: 'NoSuchFieldLevelEncryptionProfile',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionProfileSchema) } },
        },
        '486': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
        '487': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '488': {
          description: 'TooManyFieldLevelEncryptionQueryArgProfiles',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionQueryArgProfilesSchema) },
          },
        },
        '489': {
          description: 'TooManyFieldLevelEncryptionContentTypeProfiles',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionContentTypeProfilesSchema) },
          },
        },
        '490': {
          description: 'QueryArgProfileEmpty',
          content: { 'text/xml': { schema: resolver(QueryArgProfileEmptySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/field-level-encryption-profile/:Id/config',
    describeRoute({
      operationId: 'GetFieldLevelEncryptionProfileConfig2020_05_31',
      description: 'Get the field-level encryption profile configuration information.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetFieldLevelEncryptionProfileConfigResultSchema) },
          },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchFieldLevelEncryptionProfile',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionProfileSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/field-level-encryption-profile/:Id/config',
    describeRoute({
      operationId: 'UpdateFieldLevelEncryptionProfile2020_05_31',
      description: 'Update a field-level encryption profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(UpdateFieldLevelEncryptionProfileResultSchema) },
          },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'FieldLevelEncryptionProfileAlreadyExists',
          content: {
            'text/xml': { schema: resolver(FieldLevelEncryptionProfileAlreadyExistsSchema) },
          },
        },
        '482': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '483': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '484': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '485': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '486': {
          description: 'NoSuchPublicKey',
          content: { 'text/xml': { schema: resolver(NoSuchPublicKeySchema) } },
        },
        '487': {
          description: 'NoSuchFieldLevelEncryptionProfile',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionProfileSchema) } },
        },
        '488': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '489': {
          description: 'FieldLevelEncryptionProfileSizeExceeded',
          content: {
            'text/xml': { schema: resolver(FieldLevelEncryptionProfileSizeExceededSchema) },
          },
        },
        '490': {
          description: 'TooManyFieldLevelEncryptionEncryptionEntities',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionEncryptionEntitiesSchema) },
          },
        },
        '491': {
          description: 'TooManyFieldLevelEncryptionFieldPatterns',
          content: {
            'text/xml': { schema: resolver(TooManyFieldLevelEncryptionFieldPatternsSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/function/:Name',
    describeRoute({
      operationId: 'GetFunction2020_05_31',
      description:
        "<p>Gets the code of a CloudFront function. To get configuration information and metadata about a function, use <code>DescribeFunction</code>.</p> <p>To get a function's code, you must provide the function's name and stage. To get these values, you can use <code>ListFunctions</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetFunctionResultSchema) } },
        },
        '480': {
          description: 'NoSuchFunctionExists',
          content: { 'text/xml': { schema: resolver(NoSuchFunctionExistsSchema) } },
        },
        '481': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
    validator('query', z.object({ Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional() })),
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
    '/2020-05-31/distribution/:DistributionId/invalidation/:Id',
    describeRoute({
      operationId: 'GetInvalidation2020_05_31',
      description: 'Get the information about an invalidation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetInvalidationResultSchema) } },
        },
        '480': {
          description: 'NoSuchInvalidation',
          content: { 'text/xml': { schema: resolver(NoSuchInvalidationSchema) } },
        },
        '481': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ DistributionId: z.string(), Id: z.string() })),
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
    '/2020-05-31/key-group/:Id/config',
    describeRoute({
      operationId: 'GetKeyGroupConfig2020_05_31',
      description:
        "<p>Gets a key group configuration.</p> <p>To get a key group configuration, you must provide the key group's identifier. If the key group is referenced in a distribution's cache behavior, you can get the key group's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the key group is not referenced in a cache behavior, you can get the identifier using <code>ListKeyGroups</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetKeyGroupConfigResultSchema) } },
        },
        '480': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/origin-access-control/:Id/config',
    describeRoute({
      operationId: 'GetOriginAccessControlConfig2020_05_31',
      description: 'Gets a CloudFront origin access control configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetOriginAccessControlConfigResultSchema) } },
        },
        '480': {
          description: 'NoSuchOriginAccessControl',
          content: { 'text/xml': { schema: resolver(NoSuchOriginAccessControlSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/origin-access-control/:Id/config',
    describeRoute({
      operationId: 'UpdateOriginAccessControl2020_05_31',
      description: 'Updates a CloudFront origin access control.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateOriginAccessControlResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '482': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '483': {
          description: 'OriginAccessControlAlreadyExists',
          content: { 'text/xml': { schema: resolver(OriginAccessControlAlreadyExistsSchema) } },
        },
        '484': {
          description: 'NoSuchOriginAccessControl',
          content: { 'text/xml': { schema: resolver(NoSuchOriginAccessControlSchema) } },
        },
        '485': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '486': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/origin-request-policy/:Id/config',
    describeRoute({
      operationId: 'GetOriginRequestPolicyConfig2020_05_31',
      description:
        "<p>Gets an origin request policy configuration.</p> <p>To get an origin request policy configuration, you must provide the policy's identifier. If the origin request policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the origin request policy is not attached to a cache behavior, you can get the identifier using <code>ListOriginRequestPolicies</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetOriginRequestPolicyConfigResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/public-key/:Id/config',
    describeRoute({
      operationId: 'GetPublicKeyConfig2020_05_31',
      description: 'Gets a public key configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetPublicKeyConfigResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchPublicKey',
          content: { 'text/xml': { schema: resolver(NoSuchPublicKeySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/public-key/:Id/config',
    describeRoute({
      operationId: 'UpdatePublicKey2020_05_31',
      description:
        'Update public key information. Note that the only value you can change is the comment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdatePublicKeyResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'CannotChangeImmutablePublicKeyFields',
          content: { 'text/xml': { schema: resolver(CannotChangeImmutablePublicKeyFieldsSchema) } },
        },
        '482': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '483': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '484': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '485': {
          description: 'NoSuchPublicKey',
          content: { 'text/xml': { schema: resolver(NoSuchPublicKeySchema) } },
        },
        '486': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-05-31/get-realtime-log-config/',
    describeRoute({
      operationId: 'GetRealtimeLogConfig2020_05_31',
      description:
        "<p>Gets a real-time log configuration.</p> <p>To get a real-time log configuration, you can provide the configuration's name or its Amazon Resource Name (ARN). You must provide at least one. If you provide both, CloudFront uses the name to identify the real-time log configuration to get.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetRealtimeLogConfigResultSchema) } },
        },
        '480': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/response-headers-policy/:Id/config',
    describeRoute({
      operationId: 'GetResponseHeadersPolicyConfig2020_05_31',
      description:
        "<p>Gets a response headers policy configuration.</p> <p>To get a response headers policy configuration, you must provide the policy's identifier. If the response headers policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the response headers policy is not attached to a cache behavior, you can get the identifier using <code>ListResponseHeadersPolicies</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetResponseHeadersPolicyConfigResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
    '/2020-05-31/streaming-distribution/:Id/config',
    describeRoute({
      operationId: 'GetStreamingDistributionConfig2020_05_31',
      description: 'Get the configuration information about a streaming distribution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStreamingDistributionConfigResultSchema) } },
        },
        '480': {
          description: 'NoSuchStreamingDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchStreamingDistributionSchema) } },
        },
        '481': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
  .put(
    '/2020-05-31/streaming-distribution/:Id/config',
    describeRoute({
      operationId: 'UpdateStreamingDistribution2020_05_31',
      description: 'Update a streaming distribution.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateStreamingDistributionResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '482': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '483': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '484': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '485': {
          description: 'NoSuchStreamingDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchStreamingDistributionSchema) } },
        },
        '486': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '487': {
          description: 'TooManyStreamingDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyStreamingDistributionCNAMEsSchema) } },
        },
        '488': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '489': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '490': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '491': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '492': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '493': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/conflicting-alias#DistributionId&Alias',
    describeRoute({
      operationId: 'ListConflictingAliases2020_05_31',
      description:
        '<p>Gets a list of aliases (also called CNAMEs or alternate domain names) that conflict or overlap with the provided alias, and the associated CloudFront distributions and Amazon Web Services accounts for each conflicting alias. In the returned list, the distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don\'t own.</p> <p>Use this operation to find aliases that are in use in CloudFront that conflict or overlap with the provided alias. For example, if you provide <code>www.example.com</code> as input, the returned list can include <code>www.example.com</code> and the overlapping wildcard alternate domain name (<code>*.example.com</code>), if they exist. If you provide <code>*.example.com</code> as input, the returned list can include <code>*.example.com</code> and any alternate domain names covered by that wildcard (for example, <code>www.example.com</code>, <code>test.example.com</code>, <code>dev.example.com</code>, and so on), if they exist.</p> <p>To list conflicting aliases, you provide the alias to search and the ID of a distribution in your account that has an attached SSL/TLS certificate that includes the provided alias. For more information, including how to set up the distribution and certificate, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html#alternate-domain-names-move">Moving an alternate domain name to a different distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListConflictingAliasesResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DistributionId: z.string().max(25),
        Alias: z.string().max(253),
        Marker: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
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
    '/2020-05-31/distributionsByCachePolicyId/:CachePolicyId',
    describeRoute({
      operationId: 'ListDistributionsByCachePolicyId2020_05_31',
      description:
        "<p>Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified cache policy.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListDistributionsByCachePolicyIdResultSchema) },
          },
        },
        '480': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ CachePolicyId: z.string() })),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/distributionsByKeyGroupId/:KeyGroupId',
    describeRoute({
      operationId: 'ListDistributionsByKeyGroup2020_05_31',
      description:
        '<p>Gets a list of distribution IDs for distributions that have a cache behavior that references the specified key group.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListDistributionsByKeyGroupResultSchema) } },
        },
        '480': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
      },
    }),
    validator('param', z.object({ KeyGroupId: z.string() })),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/distributionsByOriginRequestPolicyId/:OriginRequestPolicyId',
    describeRoute({
      operationId: 'ListDistributionsByOriginRequestPolicyId2020_05_31',
      description:
        "<p>Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified origin request policy.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListDistributionsByOriginRequestPolicyIdResultSchema) },
          },
        },
        '480': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ OriginRequestPolicyId: z.string() })),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/distributionsByRealtimeLogConfig/',
    describeRoute({
      operationId: 'ListDistributionsByRealtimeLogConfig2020_05_31',
      description:
        "<p>Gets a list of distributions that have a cache behavior that's associated with the specified real-time log configuration.</p> <p>You can specify the real-time log configuration by its name or its Amazon Resource Name (ARN). You must provide at least one. If you provide both, CloudFront uses the name to identify the real-time log configuration to list distributions for.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ListDistributionsByRealtimeLogConfigResultSchema) },
          },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-05-31/distributionsByResponseHeadersPolicyId/:ResponseHeadersPolicyId',
    describeRoute({
      operationId: 'ListDistributionsByResponseHeadersPolicyId2020_05_31',
      description:
        "<p>Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified response headers policy.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ListDistributionsByResponseHeadersPolicyIdResultSchema),
            },
          },
        },
        '480': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
      },
    }),
    validator('param', z.object({ ResponseHeadersPolicyId: z.string() })),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/distributionsByWebACLId/:WebACLId',
    describeRoute({
      operationId: 'ListDistributionsByWebACLId2020_05_31',
      description: 'List the distributions that are associated with a specified WAF web ACL.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListDistributionsByWebACLIdResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'InvalidWebACLId',
          content: { 'text/xml': { schema: resolver(InvalidWebACLIdSchema) } },
        },
      },
    }),
    validator('param', z.object({ WebACLId: z.string() })),
    validator(
      'query',
      z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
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
    '/2020-05-31/tagging#Resource',
    describeRoute({
      operationId: 'ListTagsForResource2020_05_31',
      description: 'List tags for a CloudFront resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListTagsForResourceResultSchema) } },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'InvalidTagging',
          content: { 'text/xml': { schema: resolver(InvalidTaggingSchema) } },
        },
        '483': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/) }),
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
    '/2020-05-31/function/:Name/publish#If-Match',
    describeRoute({
      operationId: 'PublishFunction2020_05_31',
      description:
        "<p>Publishes a CloudFront function by copying the function code from the <code>DEVELOPMENT</code> stage to <code>LIVE</code>. This automatically updates all cache behaviors that are using this function to use the newly published copy in the <code>LIVE</code> stage.</p> <p>When a function is published to the <code>LIVE</code> stage, you can attach the function to a distribution's cache behavior, using the function's Amazon Resource Name (ARN).</p> <p>To publish a function, you must provide the function's name and version (<code>ETag</code> value). To get these values, you can use <code>ListFunctions</code> and <code>DescribeFunction</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PublishFunctionResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchFunctionExists',
          content: { 'text/xml': { schema: resolver(NoSuchFunctionExistsSchema) } },
        },
        '483': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '484': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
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
        'if-match': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-05-31/tagging#Operation=Tag&Resource',
    describeRoute({
      operationId: 'TagResource2020_05_31',
      description: 'Add tags to a CloudFront resource.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'InvalidTagging',
          content: { 'text/xml': { schema: resolver(InvalidTaggingSchema) } },
        },
        '483': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
        Operation: z.literal('Tag'),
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
    '/2020-05-31/function/:Name/test#If-Match',
    describeRoute({
      operationId: 'TestFunction2020_05_31',
      description:
        "<p>Tests a CloudFront function.</p> <p>To test a function, you provide an <i>event object</i> that represents an HTTP request or response that your CloudFront distribution could receive in production. CloudFront runs the function, passing it the event object that you provided, and returns the function's result (the modified event object) in the response. The response also contains function logs and error messages, if any exist. For more information about testing functions, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/managing-functions.html#test-function\">Testing functions</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>To test a function, you provide the function's name and version (<code>ETag</code> value) along with the event object. To get the function's name and version, you can use <code>ListFunctions</code> and <code>DescribeFunction</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(TestFunctionResultSchema) } },
        },
        '480': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '481': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '482': {
          description: 'NoSuchFunctionExists',
          content: { 'text/xml': { schema: resolver(NoSuchFunctionExistsSchema) } },
        },
        '483': {
          description: 'TestFunctionFailed',
          content: { 'text/xml': { schema: resolver(TestFunctionFailedSchema) } },
        },
        '484': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator('param', z.object({ Name: z.string() })),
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
        'if-match': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-05-31/tagging#Operation=Untag&Resource',
    describeRoute({
      operationId: 'UntagResource2020_05_31',
      description: 'Remove tags from a CloudFront resource.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'InvalidTagging',
          content: { 'text/xml': { schema: resolver(InvalidTaggingSchema) } },
        },
        '483': {
          description: 'NoSuchResource',
          content: { 'text/xml': { schema: resolver(NoSuchResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
        Operation: z.literal('Untag'),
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
  .put(
    '/2020-05-31/distribution/:Id/promote-staging-config',
    describeRoute({
      operationId: 'UpdateDistributionWithStagingConfig2020_05_31',
      description:
        '<p>Copies the staging distribution\'s configuration to its corresponding primary distribution. The primary distribution retains its <code>Aliases</code> (also known as alternate domain names or CNAMEs) and <code>ContinuousDeploymentPolicyId</code> value, but otherwise its configuration is overwritten to match the staging distribution.</p> <p>You can use this operation in a continuous deployment workflow after you have tested configuration changes on the staging distribution. After using a continuous deployment policy to move a portion of your domain name\'s traffic to the staging distribution and verifying that it works as intended, you can use this operation to copy the staging distribution\'s configuration to the primary distribution. This action will disable the continuous deployment policy and move your domain\'s traffic back to the primary distribution.</p> <p>This API operation requires the following IAM permissions:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_GetDistribution.html">GetDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_UpdateDistribution.html">UpdateDistribution</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(UpdateDistributionWithStagingConfigResultSchema) },
          },
        },
        '480': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
        },
        '481': {
          description: 'CNAMEAlreadyExists',
          content: { 'text/xml': { schema: resolver(CNAMEAlreadyExistsSchema) } },
        },
        '482': {
          description: 'IllegalUpdate',
          content: { 'text/xml': { schema: resolver(IllegalUpdateSchema) } },
        },
        '483': {
          description: 'InvalidIfMatchVersion',
          content: { 'text/xml': { schema: resolver(InvalidIfMatchVersionSchema) } },
        },
        '484': {
          description: 'MissingBody',
          content: { 'text/xml': { schema: resolver(MissingBodySchema) } },
        },
        '485': {
          description: 'NoSuchDistribution',
          content: { 'text/xml': { schema: resolver(NoSuchDistributionSchema) } },
        },
        '486': {
          description: 'PreconditionFailed',
          content: { 'text/xml': { schema: resolver(PreconditionFailedSchema) } },
        },
        '487': {
          description: 'TooManyDistributionCNAMEs',
          content: { 'text/xml': { schema: resolver(TooManyDistributionCNAMEsSchema) } },
        },
        '488': {
          description: 'InvalidDefaultRootObject',
          content: { 'text/xml': { schema: resolver(InvalidDefaultRootObjectSchema) } },
        },
        '489': {
          description: 'InvalidRelativePath',
          content: { 'text/xml': { schema: resolver(InvalidRelativePathSchema) } },
        },
        '490': {
          description: 'InvalidErrorCode',
          content: { 'text/xml': { schema: resolver(InvalidErrorCodeSchema) } },
        },
        '491': {
          description: 'InvalidResponseCode',
          content: { 'text/xml': { schema: resolver(InvalidResponseCodeSchema) } },
        },
        '492': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '493': {
          description: 'InvalidOriginAccessIdentity',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessIdentitySchema) } },
        },
        '494': {
          description: 'InvalidOriginAccessControl',
          content: { 'text/xml': { schema: resolver(InvalidOriginAccessControlSchema) } },
        },
        '495': {
          description: 'TooManyTrustedSigners',
          content: { 'text/xml': { schema: resolver(TooManyTrustedSignersSchema) } },
        },
        '496': {
          description: 'TrustedSignerDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedSignerDoesNotExistSchema) } },
        },
        '497': {
          description: 'InvalidViewerCertificate',
          content: { 'text/xml': { schema: resolver(InvalidViewerCertificateSchema) } },
        },
        '498': {
          description: 'InvalidMinimumProtocolVersion',
          content: { 'text/xml': { schema: resolver(InvalidMinimumProtocolVersionSchema) } },
        },
        '499': {
          description: 'InvalidRequiredProtocol',
          content: { 'text/xml': { schema: resolver(InvalidRequiredProtocolSchema) } },
        },
        '500': {
          description: 'NoSuchOrigin',
          content: { 'text/xml': { schema: resolver(NoSuchOriginSchema) } },
        },
        '501': {
          description: 'TooManyOrigins',
          content: { 'text/xml': { schema: resolver(TooManyOriginsSchema) } },
        },
        '502': {
          description: 'TooManyOriginGroupsPerDistribution',
          content: { 'text/xml': { schema: resolver(TooManyOriginGroupsPerDistributionSchema) } },
        },
        '503': {
          description: 'TooManyCacheBehaviors',
          content: { 'text/xml': { schema: resolver(TooManyCacheBehaviorsSchema) } },
        },
        '504': {
          description: 'TooManyCookieNamesInWhiteList',
          content: { 'text/xml': { schema: resolver(TooManyCookieNamesInWhiteListSchema) } },
        },
        '505': {
          description: 'InvalidForwardCookies',
          content: { 'text/xml': { schema: resolver(InvalidForwardCookiesSchema) } },
        },
        '506': {
          description: 'TooManyHeadersInForwardedValues',
          content: { 'text/xml': { schema: resolver(TooManyHeadersInForwardedValuesSchema) } },
        },
        '507': {
          description: 'InvalidHeadersForS3Origin',
          content: { 'text/xml': { schema: resolver(InvalidHeadersForS3OriginSchema) } },
        },
        '508': {
          description: 'InconsistentQuantities',
          content: { 'text/xml': { schema: resolver(InconsistentQuantitiesSchema) } },
        },
        '509': {
          description: 'TooManyCertificates',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesSchema) } },
        },
        '510': {
          description: 'InvalidLocationCode',
          content: { 'text/xml': { schema: resolver(InvalidLocationCodeSchema) } },
        },
        '511': {
          description: 'InvalidGeoRestrictionParameter',
          content: { 'text/xml': { schema: resolver(InvalidGeoRestrictionParameterSchema) } },
        },
        '512': {
          description: 'InvalidTTLOrder',
          content: { 'text/xml': { schema: resolver(InvalidTTLOrderSchema) } },
        },
        '513': {
          description: 'InvalidWebACLId',
          content: { 'text/xml': { schema: resolver(InvalidWebACLIdSchema) } },
        },
        '514': {
          description: 'TooManyOriginCustomHeaders',
          content: { 'text/xml': { schema: resolver(TooManyOriginCustomHeadersSchema) } },
        },
        '515': {
          description: 'TooManyQueryStringParameters',
          content: { 'text/xml': { schema: resolver(TooManyQueryStringParametersSchema) } },
        },
        '516': {
          description: 'InvalidQueryStringParameters',
          content: { 'text/xml': { schema: resolver(InvalidQueryStringParametersSchema) } },
        },
        '517': {
          description: 'TooManyDistributionsWithLambdaAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithLambdaAssociationsSchema) },
          },
        },
        '518': {
          description: 'TooManyDistributionsWithSingleFunctionARN',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithSingleFunctionARNSchema) },
          },
        },
        '519': {
          description: 'TooManyLambdaFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyLambdaFunctionAssociationsSchema) } },
        },
        '520': {
          description: 'InvalidLambdaFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidLambdaFunctionAssociationSchema) } },
        },
        '521': {
          description: 'TooManyDistributionsWithFunctionAssociations',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsWithFunctionAssociationsSchema) },
          },
        },
        '522': {
          description: 'TooManyFunctionAssociations',
          content: { 'text/xml': { schema: resolver(TooManyFunctionAssociationsSchema) } },
        },
        '523': {
          description: 'InvalidFunctionAssociation',
          content: { 'text/xml': { schema: resolver(InvalidFunctionAssociationSchema) } },
        },
        '524': {
          description: 'InvalidOriginReadTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginReadTimeoutSchema) } },
        },
        '525': {
          description: 'InvalidOriginKeepaliveTimeout',
          content: { 'text/xml': { schema: resolver(InvalidOriginKeepaliveTimeoutSchema) } },
        },
        '526': {
          description: 'NoSuchFieldLevelEncryptionConfig',
          content: { 'text/xml': { schema: resolver(NoSuchFieldLevelEncryptionConfigSchema) } },
        },
        '527': {
          description: 'IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior',
          content: {
            'text/xml': {
              schema: resolver(IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema),
            },
          },
        },
        '528': {
          description: 'TooManyDistributionsAssociatedToFieldLevelEncryptionConfig',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema),
            },
          },
        },
        '529': {
          description: 'NoSuchCachePolicy',
          content: { 'text/xml': { schema: resolver(NoSuchCachePolicySchema) } },
        },
        '530': {
          description: 'TooManyDistributionsAssociatedToCachePolicy',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToCachePolicySchema) },
          },
        },
        '531': {
          description: 'TooManyDistributionsAssociatedToOriginAccessControl',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginAccessControlSchema),
            },
          },
        },
        '532': {
          description: 'NoSuchResponseHeadersPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchResponseHeadersPolicySchema) } },
        },
        '533': {
          description: 'TooManyDistributionsAssociatedToResponseHeadersPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToResponseHeadersPolicySchema),
            },
          },
        },
        '534': {
          description: 'NoSuchOriginRequestPolicy',
          content: { 'text/xml': { schema: resolver(NoSuchOriginRequestPolicySchema) } },
        },
        '535': {
          description: 'TooManyDistributionsAssociatedToOriginRequestPolicy',
          content: {
            'text/xml': {
              schema: resolver(TooManyDistributionsAssociatedToOriginRequestPolicySchema),
            },
          },
        },
        '536': {
          description: 'TooManyDistributionsAssociatedToKeyGroup',
          content: {
            'text/xml': { schema: resolver(TooManyDistributionsAssociatedToKeyGroupSchema) },
          },
        },
        '537': {
          description: 'TooManyKeyGroupsAssociatedToDistribution',
          content: {
            'text/xml': { schema: resolver(TooManyKeyGroupsAssociatedToDistributionSchema) },
          },
        },
        '538': {
          description: 'TrustedKeyGroupDoesNotExist',
          content: { 'text/xml': { schema: resolver(TrustedKeyGroupDoesNotExistSchema) } },
        },
        '539': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '540': {
          description: 'RealtimeLogConfigOwnerMismatch',
          content: { 'text/xml': { schema: resolver(RealtimeLogConfigOwnerMismatchSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string() })),
    validator('query', z.object({ StagingDistributionId: z.string().exactOptional() })),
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
        'if-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2020-05-31/realtime-log-config/',
    describeRoute({
      operationId: 'UpdateRealtimeLogConfig2020_05_31',
      description:
        "<p>Updates a real-time log configuration.</p> <p>When you update a real-time log configuration, all the parameters are updated with the values provided in the request. You cannot update some parameters independent of others. To update a real-time log configuration:</p> <ol> <li> <p>Call <code>GetRealtimeLogConfig</code> to get the current real-time log configuration.</p> </li> <li> <p>Locally modify the parameters in the real-time log configuration that you want to update.</p> </li> <li> <p>Call this API (<code>UpdateRealtimeLogConfig</code>) by providing the entire real-time log configuration, including the parameters that you modified and those that you didn't.</p> </li> </ol> <p>You cannot update a real-time log configuration's <code>Name</code> or <code>ARN</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateRealtimeLogConfigResultSchema) } },
        },
        '480': {
          description: 'NoSuchRealtimeLogConfig',
          content: { 'text/xml': { schema: resolver(NoSuchRealtimeLogConfigSchema) } },
        },
        '481': {
          description: 'InvalidArgument',
          content: { 'text/xml': { schema: resolver(InvalidArgumentSchema) } },
        },
        '482': {
          description: 'AccessDenied',
          content: { 'text/xml': { schema: resolver(AccessDeniedSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
