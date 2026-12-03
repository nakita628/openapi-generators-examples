import { Hono } from 'hono'
import {
  put20200531DistributionTargetDistributionIdAssociateAliasAliasHandler,
  post20200531DistributionPrimaryDistributionIdCopyHandler,
  get20200531CachePolicyHandler,
  post20200531CachePolicyHandler,
  get20200531OriginAccessIdentityCloudfrontHandler,
  post20200531OriginAccessIdentityCloudfrontHandler,
  get20200531ContinuousDeploymentPolicyHandler,
  post20200531ContinuousDeploymentPolicyHandler,
  get20200531DistributionHandler,
  post20200531DistributionHandler,
  post20200531DistributionWithTagsHandler,
  get20200531FieldLevelEncryptionHandler,
  post20200531FieldLevelEncryptionHandler,
  get20200531FieldLevelEncryptionProfileHandler,
  post20200531FieldLevelEncryptionProfileHandler,
  get20200531FunctionHandler,
  post20200531FunctionHandler,
  get20200531DistributionDistributionIdInvalidationHandler,
  post20200531DistributionDistributionIdInvalidationHandler,
  get20200531KeyGroupHandler,
  post20200531KeyGroupHandler,
  get20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler,
  post20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler,
  delete20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler,
  get20200531OriginAccessControlHandler,
  post20200531OriginAccessControlHandler,
  get20200531OriginRequestPolicyHandler,
  post20200531OriginRequestPolicyHandler,
  get20200531PublicKeyHandler,
  post20200531PublicKeyHandler,
  get20200531RealtimeLogConfigHandler,
  post20200531RealtimeLogConfigHandler,
  get20200531ResponseHeadersPolicyHandler,
  post20200531ResponseHeadersPolicyHandler,
  get20200531StreamingDistributionHandler,
  post20200531StreamingDistributionHandler,
  post20200531StreamingDistributionWithTagsHandler,
  get20200531CachePolicyIdHandler,
  put20200531CachePolicyIdHandler,
  delete20200531CachePolicyIdHandler,
  get20200531OriginAccessIdentityCloudfrontIdHandler,
  delete20200531OriginAccessIdentityCloudfrontIdHandler,
  get20200531ContinuousDeploymentPolicyIdHandler,
  put20200531ContinuousDeploymentPolicyIdHandler,
  delete20200531ContinuousDeploymentPolicyIdHandler,
  get20200531DistributionIdHandler,
  delete20200531DistributionIdHandler,
  get20200531FieldLevelEncryptionIdHandler,
  delete20200531FieldLevelEncryptionIdHandler,
  get20200531FieldLevelEncryptionProfileIdHandler,
  delete20200531FieldLevelEncryptionProfileIdHandler,
  put20200531FunctionNameIfMatchHandler,
  delete20200531FunctionNameIfMatchHandler,
  get20200531KeyGroupIdHandler,
  put20200531KeyGroupIdHandler,
  delete20200531KeyGroupIdHandler,
  get20200531OriginAccessControlIdHandler,
  delete20200531OriginAccessControlIdHandler,
  get20200531OriginRequestPolicyIdHandler,
  put20200531OriginRequestPolicyIdHandler,
  delete20200531OriginRequestPolicyIdHandler,
  get20200531PublicKeyIdHandler,
  delete20200531PublicKeyIdHandler,
  post20200531DeleteRealtimeLogConfigIndexHandler,
  get20200531ResponseHeadersPolicyIdHandler,
  put20200531ResponseHeadersPolicyIdHandler,
  delete20200531ResponseHeadersPolicyIdHandler,
  get20200531StreamingDistributionIdHandler,
  delete20200531StreamingDistributionIdHandler,
  get20200531FunctionNameDescribeHandler,
  get20200531CachePolicyIdConfigHandler,
  get20200531OriginAccessIdentityCloudfrontIdConfigHandler,
  put20200531OriginAccessIdentityCloudfrontIdConfigHandler,
  get20200531ContinuousDeploymentPolicyIdConfigHandler,
  get20200531DistributionIdConfigHandler,
  put20200531DistributionIdConfigHandler,
  get20200531FieldLevelEncryptionIdConfigHandler,
  put20200531FieldLevelEncryptionIdConfigHandler,
  get20200531FieldLevelEncryptionProfileIdConfigHandler,
  put20200531FieldLevelEncryptionProfileIdConfigHandler,
  get20200531FunctionNameHandler,
  get20200531DistributionDistributionIdInvalidationIdHandler,
  get20200531KeyGroupIdConfigHandler,
  get20200531OriginAccessControlIdConfigHandler,
  put20200531OriginAccessControlIdConfigHandler,
  get20200531OriginRequestPolicyIdConfigHandler,
  get20200531PublicKeyIdConfigHandler,
  put20200531PublicKeyIdConfigHandler,
  post20200531GetRealtimeLogConfigIndexHandler,
  get20200531ResponseHeadersPolicyIdConfigHandler,
  get20200531StreamingDistributionIdConfigHandler,
  put20200531StreamingDistributionIdConfigHandler,
  get20200531ConflictingAliasDistributionIdAliasHandler,
  get20200531DistributionsByCachePolicyIdCachePolicyIdHandler,
  get20200531DistributionsByKeyGroupIdKeyGroupIdHandler,
  get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdHandler,
  post20200531DistributionsByRealtimeLogConfigIndexHandler,
  get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdHandler,
  get20200531DistributionsByWebACLIdWebACLIdHandler,
  get20200531TaggingResourceHandler,
  post20200531FunctionNamePublishIfMatchHandler,
  post20200531TaggingOperationTagResourceHandler,
  post20200531FunctionNameTestIfMatchHandler,
  post20200531TaggingOperationUntagResourceHandler,
  put20200531DistributionIdPromoteStagingConfigHandler,
  put20200531RealtimeLogConfigIndexHandler,
} from '../routes'

export const _20200531Handler = new Hono()
  .put(
    '/2020-05-31/distribution/:TargetDistributionId/associate-alias#Alias',
    put20200531DistributionTargetDistributionIdAssociateAliasAliasHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-05-31/distribution/:PrimaryDistributionId/copy',
    post20200531DistributionPrimaryDistributionIdCopyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/cache-policy',
    get20200531CachePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/cache-policy',
    post20200531CachePolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-access-identity/cloudfront',
    get20200531OriginAccessIdentityCloudfrontHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/origin-access-identity/cloudfront',
    post20200531OriginAccessIdentityCloudfrontHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/continuous-deployment-policy',
    get20200531ContinuousDeploymentPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/continuous-deployment-policy',
    post20200531ContinuousDeploymentPolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distribution',
    get20200531DistributionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/distribution',
    post20200531DistributionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/distribution#WithTags',
    post20200531DistributionWithTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/field-level-encryption',
    get20200531FieldLevelEncryptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/field-level-encryption',
    post20200531FieldLevelEncryptionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/field-level-encryption-profile',
    get20200531FieldLevelEncryptionProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/field-level-encryption-profile',
    post20200531FieldLevelEncryptionProfileHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/function',
    get20200531FunctionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/function',
    post20200531FunctionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distribution/:DistributionId/invalidation',
    get20200531DistributionDistributionIdInvalidationHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-05-31/distribution/:DistributionId/invalidation',
    post20200531DistributionDistributionIdInvalidationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/key-group',
    get20200531KeyGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/key-group',
    post20200531KeyGroupHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription/',
    get20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription/',
    post20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription/',
    delete20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-05-31/origin-access-control',
    get20200531OriginAccessControlHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/origin-access-control',
    post20200531OriginAccessControlHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-request-policy',
    get20200531OriginRequestPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/origin-request-policy',
    post20200531OriginRequestPolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/public-key',
    get20200531PublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/public-key',
    post20200531PublicKeyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/realtime-log-config',
    get20200531RealtimeLogConfigHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/realtime-log-config',
    post20200531RealtimeLogConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/response-headers-policy',
    get20200531ResponseHeadersPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/response-headers-policy',
    post20200531ResponseHeadersPolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/streaming-distribution',
    get20200531StreamingDistributionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/streaming-distribution',
    post20200531StreamingDistributionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/streaming-distribution#WithTags',
    post20200531StreamingDistributionWithTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/cache-policy/:Id',
    get20200531CachePolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/cache-policy/:Id',
    put20200531CachePolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/cache-policy/:Id',
    delete20200531CachePolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-access-identity/cloudfront/:Id',
    get20200531OriginAccessIdentityCloudfrontIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/origin-access-identity/cloudfront/:Id',
    delete20200531OriginAccessIdentityCloudfrontIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/continuous-deployment-policy/:Id',
    get20200531ContinuousDeploymentPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/continuous-deployment-policy/:Id',
    put20200531ContinuousDeploymentPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/continuous-deployment-policy/:Id',
    delete20200531ContinuousDeploymentPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distribution/:Id',
    get20200531DistributionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/distribution/:Id',
    delete20200531DistributionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/field-level-encryption/:Id',
    get20200531FieldLevelEncryptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/field-level-encryption/:Id',
    delete20200531FieldLevelEncryptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/field-level-encryption-profile/:Id',
    get20200531FieldLevelEncryptionProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/field-level-encryption-profile/:Id',
    delete20200531FieldLevelEncryptionProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/function/:Name#If-Match',
    put20200531FunctionNameIfMatchHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/function/:Name#If-Match',
    delete20200531FunctionNameIfMatchHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/key-group/:Id',
    get20200531KeyGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/key-group/:Id',
    put20200531KeyGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/key-group/:Id',
    delete20200531KeyGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-access-control/:Id',
    get20200531OriginAccessControlIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/origin-access-control/:Id',
    delete20200531OriginAccessControlIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-request-policy/:Id',
    get20200531OriginRequestPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/origin-request-policy/:Id',
    put20200531OriginRequestPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/origin-request-policy/:Id',
    delete20200531OriginRequestPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/public-key/:Id',
    get20200531PublicKeyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/public-key/:Id',
    delete20200531PublicKeyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/delete-realtime-log-config/',
    post20200531DeleteRealtimeLogConfigIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/response-headers-policy/:Id',
    get20200531ResponseHeadersPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/response-headers-policy/:Id',
    put20200531ResponseHeadersPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/response-headers-policy/:Id',
    delete20200531ResponseHeadersPolicyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/streaming-distribution/:Id',
    get20200531StreamingDistributionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-05-31/streaming-distribution/:Id',
    delete20200531StreamingDistributionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/function/:Name/describe',
    get20200531FunctionNameDescribeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/cache-policy/:Id/config',
    get20200531CachePolicyIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-access-identity/cloudfront/:Id/config',
    get20200531OriginAccessIdentityCloudfrontIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/origin-access-identity/cloudfront/:Id/config',
    put20200531OriginAccessIdentityCloudfrontIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/continuous-deployment-policy/:Id/config',
    get20200531ContinuousDeploymentPolicyIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distribution/:Id/config',
    get20200531DistributionIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/distribution/:Id/config',
    put20200531DistributionIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/field-level-encryption/:Id/config',
    get20200531FieldLevelEncryptionIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/field-level-encryption/:Id/config',
    put20200531FieldLevelEncryptionIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/field-level-encryption-profile/:Id/config',
    get20200531FieldLevelEncryptionProfileIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/field-level-encryption-profile/:Id/config',
    put20200531FieldLevelEncryptionProfileIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/function/:Name',
    get20200531FunctionNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distribution/:DistributionId/invalidation/:Id',
    get20200531DistributionDistributionIdInvalidationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/key-group/:Id/config',
    get20200531KeyGroupIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-access-control/:Id/config',
    get20200531OriginAccessControlIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/origin-access-control/:Id/config',
    put20200531OriginAccessControlIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/origin-request-policy/:Id/config',
    get20200531OriginRequestPolicyIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/public-key/:Id/config',
    get20200531PublicKeyIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/public-key/:Id/config',
    put20200531PublicKeyIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/get-realtime-log-config/',
    post20200531GetRealtimeLogConfigIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/response-headers-policy/:Id/config',
    get20200531ResponseHeadersPolicyIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/streaming-distribution/:Id/config',
    get20200531StreamingDistributionIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/streaming-distribution/:Id/config',
    put20200531StreamingDistributionIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/conflicting-alias#DistributionId&Alias',
    get20200531ConflictingAliasDistributionIdAliasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distributionsByCachePolicyId/:CachePolicyId',
    get20200531DistributionsByCachePolicyIdCachePolicyIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-05-31/distributionsByKeyGroupId/:KeyGroupId',
    get20200531DistributionsByKeyGroupIdKeyGroupIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-05-31/distributionsByOriginRequestPolicyId/:OriginRequestPolicyId',
    get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-05-31/distributionsByRealtimeLogConfig/',
    post20200531DistributionsByRealtimeLogConfigIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/distributionsByResponseHeadersPolicyId/:ResponseHeadersPolicyId',
    get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-05-31/distributionsByWebACLId/:WebACLId',
    get20200531DistributionsByWebACLIdWebACLIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-05-31/tagging#Resource',
    get20200531TaggingResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/function/:Name/publish#If-Match',
    post20200531FunctionNamePublishIfMatchHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/tagging#Operation=Tag&Resource',
    post20200531TaggingOperationTagResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/function/:Name/test#If-Match',
    post20200531FunctionNameTestIfMatchHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-05-31/tagging#Operation=Untag&Resource',
    post20200531TaggingOperationUntagResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/distribution/:Id/promote-staging-config',
    put20200531DistributionIdPromoteStagingConfigHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-05-31/realtime-log-config/',
    put20200531RealtimeLogConfigIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
