import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const _20200531Router = t.router({
  put20200531DistributionTargetDistributionIdAssociateAliasAlias: t.procedure
    .input(type({ TargetDistributionId: 'string', Alias: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionPrimaryDistributionIdCopy: t.procedure
    .input(type({ PrimaryDistributionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicy: t.procedure
    .input(type({ 'Type?': "'managed' | 'custom'", 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531CachePolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfront: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessIdentityCloudfront: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ContinuousDeploymentPolicy: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531ContinuousDeploymentPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Distribution: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531Distribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531DistributionWithTags: t.procedure.input(type({ WithTags: 'true' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryption: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryption: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionProfile: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryptionProfile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Function: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string', 'Stage?': "'DEVELOPMENT' | 'LIVE'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531Function: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionDistributionIdInvalidation: t.procedure
    .input(type({ DistributionId: 'string', 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionDistributionIdInvalidation: t.procedure
    .input(type({ DistributionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroup: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531KeyGroup: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(type({ DistributionId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(type({ DistributionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(type({ DistributionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessControl: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessControl: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginRequestPolicy: t.procedure
    .input(type({ 'Type?': "'managed' | 'custom'", 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginRequestPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531PublicKey: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531PublicKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531RealtimeLogConfig: t.procedure
    .input(type({ 'MaxItems?': 'string', 'Marker?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicy: t.procedure
    .input(type({ 'Type?': "'managed' | 'custom'", 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531ResponseHeadersPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531StreamingDistribution: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531StreamingDistribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531StreamingDistributionWithTags: t.procedure
    .input(type({ WithTags: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531CachePolicyId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531CachePolicyId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(type({ Id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531ContinuousDeploymentPolicyId: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531ContinuousDeploymentPolicyId: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531DistributionId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531FieldLevelEncryptionId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionProfileId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531FieldLevelEncryptionProfileId: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FunctionNameIfMatch: t.procedure.input(type({ Name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531FunctionNameIfMatch: t.procedure.input(type({ Name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531KeyGroupId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531KeyGroupId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531KeyGroupId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessControlId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531OriginAccessControlId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginRequestPolicyId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531OriginRequestPolicyId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531OriginRequestPolicyId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531PublicKeyId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531PublicKeyId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531DeleteRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531ResponseHeadersPolicyId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531ResponseHeadersPolicyId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531StreamingDistributionId: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531StreamingDistributionId: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FunctionNameDescribe: t.procedure
    .input(type({ Name: 'string', 'Stage?': "'DEVELOPMENT' | 'LIVE'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(type({ Id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyIdConfig: t.procedure
    .input(type({ Id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531DistributionIdConfig: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531FieldLevelEncryptionIdConfig: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(type({ Id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FunctionName: t.procedure
    .input(type({ Name: 'string', 'Stage?': "'DEVELOPMENT' | 'LIVE'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionDistributionIdInvalidationId: t.procedure
    .input(type({ DistributionId: 'string', Id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroupIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessControlIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531OriginAccessControlIdConfig: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginRequestPolicyIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531PublicKeyIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531PublicKeyIdConfig: t.procedure.input(type({ Id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531GetRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531StreamingDistributionIdConfig: t.procedure.input(type({ Id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531StreamingDistributionIdConfig: t.procedure
    .input(type({ Id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ConflictingAliasDistributionIdAlias: t.procedure
    .input(
      type({
        DistributionId: type('string').narrow(
          (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
        ),
        Alias: type('string').narrow(
          (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
        ),
        'Marker?': 'string',
        'MaxItems?': 'number.integer <= 100',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByCachePolicyIdCachePolicyId: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string', CachePolicyId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByKeyGroupIdKeyGroupId: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string', KeyGroupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyId: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string', OriginRequestPolicyId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionsByRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyId: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string', ResponseHeadersPolicyId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByWebACLIdWebACLId: t.procedure
    .input(type({ 'Marker?': 'string', 'MaxItems?': 'string', WebACLId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531TaggingResource: t.procedure
    .input(type({ Resource: type('string').and(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNamePublishIfMatch: t.procedure
    .input(type({ Name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531TaggingOperationTagResource: t.procedure
    .input(
      type({
        Resource: type('string').and(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
        Operation: "'Tag'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNameTestIfMatch: t.procedure.input(type({ Name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531TaggingOperationUntagResource: t.procedure
    .input(
      type({
        Resource: type('string').and(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
        Operation: "'Untag'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531DistributionIdPromoteStagingConfig: t.procedure
    .input(type({ Id: 'string', 'StagingDistributionId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
