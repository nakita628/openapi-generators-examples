import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSWAF20190729AssociateWebACLRouter } from './x-amz-target-awswaf20190729-associate-web-acl'
import { XAmzTargetAWSWAF20190729CheckCapacityRouter } from './x-amz-target-awswaf20190729-check-capacity'
import { XAmzTargetAWSWAF20190729CreateAPIKeyRouter } from './x-amz-target-awswaf20190729-create-api-key'
import { XAmzTargetAWSWAF20190729CreateIPSetRouter } from './x-amz-target-awswaf20190729-create-ip-set'
import { XAmzTargetAWSWAF20190729CreateRegexPatternSetRouter } from './x-amz-target-awswaf20190729-create-regex-pattern-set'
import { XAmzTargetAWSWAF20190729CreateRuleGroupRouter } from './x-amz-target-awswaf20190729-create-rule-group'
import { XAmzTargetAWSWAF20190729CreateWebACLRouter } from './x-amz-target-awswaf20190729-create-web-acl'
import { XAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsRouter } from './x-amz-target-awswaf20190729-delete-firewall-manager-rule-groups'
import { XAmzTargetAWSWAF20190729DeleteIPSetRouter } from './x-amz-target-awswaf20190729-delete-ip-set'
import { XAmzTargetAWSWAF20190729DeleteLoggingConfigurationRouter } from './x-amz-target-awswaf20190729-delete-logging-configuration'
import { XAmzTargetAWSWAF20190729DeletePermissionPolicyRouter } from './x-amz-target-awswaf20190729-delete-permission-policy'
import { XAmzTargetAWSWAF20190729DeleteRegexPatternSetRouter } from './x-amz-target-awswaf20190729-delete-regex-pattern-set'
import { XAmzTargetAWSWAF20190729DeleteRuleGroupRouter } from './x-amz-target-awswaf20190729-delete-rule-group'
import { XAmzTargetAWSWAF20190729DeleteWebACLRouter } from './x-amz-target-awswaf20190729-delete-web-acl'
import { XAmzTargetAWSWAF20190729DescribeManagedRuleGroupRouter } from './x-amz-target-awswaf20190729-describe-managed-rule-group'
import { XAmzTargetAWSWAF20190729DisassociateWebACLRouter } from './x-amz-target-awswaf20190729-disassociate-web-acl'
import { XAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlRouter } from './x-amz-target-awswaf20190729-generate-mobile-sdk-release-url'
import { XAmzTargetAWSWAF20190729GetDecryptedAPIKeyRouter } from './x-amz-target-awswaf20190729-get-decrypted-api-key'
import { XAmzTargetAWSWAF20190729GetIPSetRouter } from './x-amz-target-awswaf20190729-get-ip-set'
import { XAmzTargetAWSWAF20190729GetLoggingConfigurationRouter } from './x-amz-target-awswaf20190729-get-logging-configuration'
import { XAmzTargetAWSWAF20190729GetManagedRuleSetRouter } from './x-amz-target-awswaf20190729-get-managed-rule-set'
import { XAmzTargetAWSWAF20190729GetMobileSdkReleaseRouter } from './x-amz-target-awswaf20190729-get-mobile-sdk-release'
import { XAmzTargetAWSWAF20190729GetPermissionPolicyRouter } from './x-amz-target-awswaf20190729-get-permission-policy'
import { XAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysRouter } from './x-amz-target-awswaf20190729-get-rate-based-statement-managed-keys'
import { XAmzTargetAWSWAF20190729GetRegexPatternSetRouter } from './x-amz-target-awswaf20190729-get-regex-pattern-set'
import { XAmzTargetAWSWAF20190729GetRuleGroupRouter } from './x-amz-target-awswaf20190729-get-rule-group'
import { XAmzTargetAWSWAF20190729GetSampledRequestsRouter } from './x-amz-target-awswaf20190729-get-sampled-requests'
import { XAmzTargetAWSWAF20190729GetWebACLRouter } from './x-amz-target-awswaf20190729-get-web-acl'
import { XAmzTargetAWSWAF20190729GetWebACLForResourceRouter } from './x-amz-target-awswaf20190729-get-web-acl-for-resource'
import { XAmzTargetAWSWAF20190729ListAPIKeysRouter } from './x-amz-target-awswaf20190729-list-api-keys'
import { XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsRouter } from './x-amz-target-awswaf20190729-list-available-managed-rule-group-versions'
import { XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsRouter } from './x-amz-target-awswaf20190729-list-available-managed-rule-groups'
import { XAmzTargetAWSWAF20190729ListIPSetsRouter } from './x-amz-target-awswaf20190729-list-ip-sets'
import { XAmzTargetAWSWAF20190729ListLoggingConfigurationsRouter } from './x-amz-target-awswaf20190729-list-logging-configurations'
import { XAmzTargetAWSWAF20190729ListManagedRuleSetsRouter } from './x-amz-target-awswaf20190729-list-managed-rule-sets'
import { XAmzTargetAWSWAF20190729ListMobileSdkReleasesRouter } from './x-amz-target-awswaf20190729-list-mobile-sdk-releases'
import { XAmzTargetAWSWAF20190729ListRegexPatternSetsRouter } from './x-amz-target-awswaf20190729-list-regex-pattern-sets'
import { XAmzTargetAWSWAF20190729ListResourcesForWebACLRouter } from './x-amz-target-awswaf20190729-list-resources-for-web-acl'
import { XAmzTargetAWSWAF20190729ListRuleGroupsRouter } from './x-amz-target-awswaf20190729-list-rule-groups'
import { XAmzTargetAWSWAF20190729ListTagsForResourceRouter } from './x-amz-target-awswaf20190729-list-tags-for-resource'
import { XAmzTargetAWSWAF20190729ListWebACLsRouter } from './x-amz-target-awswaf20190729-list-web-ac-ls'
import { XAmzTargetAWSWAF20190729PutLoggingConfigurationRouter } from './x-amz-target-awswaf20190729-put-logging-configuration'
import { XAmzTargetAWSWAF20190729PutManagedRuleSetVersionsRouter } from './x-amz-target-awswaf20190729-put-managed-rule-set-versions'
import { XAmzTargetAWSWAF20190729PutPermissionPolicyRouter } from './x-amz-target-awswaf20190729-put-permission-policy'
import { XAmzTargetAWSWAF20190729TagResourceRouter } from './x-amz-target-awswaf20190729-tag-resource'
import { XAmzTargetAWSWAF20190729UntagResourceRouter } from './x-amz-target-awswaf20190729-untag-resource'
import { XAmzTargetAWSWAF20190729UpdateIPSetRouter } from './x-amz-target-awswaf20190729-update-ip-set'
import { XAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateRouter } from './x-amz-target-awswaf20190729-update-managed-rule-set-version-expiry-date'
import { XAmzTargetAWSWAF20190729UpdateRegexPatternSetRouter } from './x-amz-target-awswaf20190729-update-regex-pattern-set'
import { XAmzTargetAWSWAF20190729UpdateRuleGroupRouter } from './x-amz-target-awswaf20190729-update-rule-group'
import { XAmzTargetAWSWAF20190729UpdateWebACLRouter } from './x-amz-target-awswaf20190729-update-web-acl'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSWAF20190729AssociateWebACL: XAmzTargetAWSWAF20190729AssociateWebACLRouter,
  XAmzTargetAWSWAF20190729CheckCapacity: XAmzTargetAWSWAF20190729CheckCapacityRouter,
  XAmzTargetAWSWAF20190729CreateAPIKey: XAmzTargetAWSWAF20190729CreateAPIKeyRouter,
  XAmzTargetAWSWAF20190729CreateIPSet: XAmzTargetAWSWAF20190729CreateIPSetRouter,
  XAmzTargetAWSWAF20190729CreateRegexPatternSet:
    XAmzTargetAWSWAF20190729CreateRegexPatternSetRouter,
  XAmzTargetAWSWAF20190729CreateRuleGroup: XAmzTargetAWSWAF20190729CreateRuleGroupRouter,
  XAmzTargetAWSWAF20190729CreateWebACL: XAmzTargetAWSWAF20190729CreateWebACLRouter,
  XAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroups:
    XAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsRouter,
  XAmzTargetAWSWAF20190729DeleteIPSet: XAmzTargetAWSWAF20190729DeleteIPSetRouter,
  XAmzTargetAWSWAF20190729DeleteLoggingConfiguration:
    XAmzTargetAWSWAF20190729DeleteLoggingConfigurationRouter,
  XAmzTargetAWSWAF20190729DeletePermissionPolicy:
    XAmzTargetAWSWAF20190729DeletePermissionPolicyRouter,
  XAmzTargetAWSWAF20190729DeleteRegexPatternSet:
    XAmzTargetAWSWAF20190729DeleteRegexPatternSetRouter,
  XAmzTargetAWSWAF20190729DeleteRuleGroup: XAmzTargetAWSWAF20190729DeleteRuleGroupRouter,
  XAmzTargetAWSWAF20190729DeleteWebACL: XAmzTargetAWSWAF20190729DeleteWebACLRouter,
  XAmzTargetAWSWAF20190729DescribeManagedRuleGroup:
    XAmzTargetAWSWAF20190729DescribeManagedRuleGroupRouter,
  XAmzTargetAWSWAF20190729DisassociateWebACL: XAmzTargetAWSWAF20190729DisassociateWebACLRouter,
  XAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrl:
    XAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlRouter,
  XAmzTargetAWSWAF20190729GetDecryptedAPIKey: XAmzTargetAWSWAF20190729GetDecryptedAPIKeyRouter,
  XAmzTargetAWSWAF20190729GetIPSet: XAmzTargetAWSWAF20190729GetIPSetRouter,
  XAmzTargetAWSWAF20190729GetLoggingConfiguration:
    XAmzTargetAWSWAF20190729GetLoggingConfigurationRouter,
  XAmzTargetAWSWAF20190729GetManagedRuleSet: XAmzTargetAWSWAF20190729GetManagedRuleSetRouter,
  XAmzTargetAWSWAF20190729GetMobileSdkRelease: XAmzTargetAWSWAF20190729GetMobileSdkReleaseRouter,
  XAmzTargetAWSWAF20190729GetPermissionPolicy: XAmzTargetAWSWAF20190729GetPermissionPolicyRouter,
  XAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeys:
    XAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysRouter,
  XAmzTargetAWSWAF20190729GetRegexPatternSet: XAmzTargetAWSWAF20190729GetRegexPatternSetRouter,
  XAmzTargetAWSWAF20190729GetRuleGroup: XAmzTargetAWSWAF20190729GetRuleGroupRouter,
  XAmzTargetAWSWAF20190729GetSampledRequests: XAmzTargetAWSWAF20190729GetSampledRequestsRouter,
  XAmzTargetAWSWAF20190729GetWebACL: XAmzTargetAWSWAF20190729GetWebACLRouter,
  XAmzTargetAWSWAF20190729GetWebACLForResource: XAmzTargetAWSWAF20190729GetWebACLForResourceRouter,
  XAmzTargetAWSWAF20190729ListAPIKeys: XAmzTargetAWSWAF20190729ListAPIKeysRouter,
  XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersions:
    XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsRouter,
  XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroups:
    XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsRouter,
  XAmzTargetAWSWAF20190729ListIPSets: XAmzTargetAWSWAF20190729ListIPSetsRouter,
  XAmzTargetAWSWAF20190729ListLoggingConfigurations:
    XAmzTargetAWSWAF20190729ListLoggingConfigurationsRouter,
  XAmzTargetAWSWAF20190729ListManagedRuleSets: XAmzTargetAWSWAF20190729ListManagedRuleSetsRouter,
  XAmzTargetAWSWAF20190729ListMobileSdkReleases:
    XAmzTargetAWSWAF20190729ListMobileSdkReleasesRouter,
  XAmzTargetAWSWAF20190729ListRegexPatternSets: XAmzTargetAWSWAF20190729ListRegexPatternSetsRouter,
  XAmzTargetAWSWAF20190729ListResourcesForWebACL:
    XAmzTargetAWSWAF20190729ListResourcesForWebACLRouter,
  XAmzTargetAWSWAF20190729ListRuleGroups: XAmzTargetAWSWAF20190729ListRuleGroupsRouter,
  XAmzTargetAWSWAF20190729ListTagsForResource: XAmzTargetAWSWAF20190729ListTagsForResourceRouter,
  XAmzTargetAWSWAF20190729ListWebACLs: XAmzTargetAWSWAF20190729ListWebACLsRouter,
  XAmzTargetAWSWAF20190729PutLoggingConfiguration:
    XAmzTargetAWSWAF20190729PutLoggingConfigurationRouter,
  XAmzTargetAWSWAF20190729PutManagedRuleSetVersions:
    XAmzTargetAWSWAF20190729PutManagedRuleSetVersionsRouter,
  XAmzTargetAWSWAF20190729PutPermissionPolicy: XAmzTargetAWSWAF20190729PutPermissionPolicyRouter,
  XAmzTargetAWSWAF20190729TagResource: XAmzTargetAWSWAF20190729TagResourceRouter,
  XAmzTargetAWSWAF20190729UntagResource: XAmzTargetAWSWAF20190729UntagResourceRouter,
  XAmzTargetAWSWAF20190729UpdateIPSet: XAmzTargetAWSWAF20190729UpdateIPSetRouter,
  XAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate:
    XAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateRouter,
  XAmzTargetAWSWAF20190729UpdateRegexPatternSet:
    XAmzTargetAWSWAF20190729UpdateRegexPatternSetRouter,
  XAmzTargetAWSWAF20190729UpdateRuleGroup: XAmzTargetAWSWAF20190729UpdateRuleGroupRouter,
  XAmzTargetAWSWAF20190729UpdateWebACL: XAmzTargetAWSWAF20190729UpdateWebACLRouter,
})
