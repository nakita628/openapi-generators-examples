import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphActivityBasedTimeoutPolicyCollectionResponseSchema,
  MicrosoftGraphActivityBasedTimeoutPolicySchema,
  MicrosoftGraphAdminConsentRequestPolicySchema,
  MicrosoftGraphAuthenticationFlowsPolicySchema,
  MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
  MicrosoftGraphAuthenticationMethodsPolicySchema,
  MicrosoftGraphAuthorizationPolicySchema,
  MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema,
  MicrosoftGraphClaimsMappingPolicySchema,
  MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema,
  MicrosoftGraphConditionalAccessPolicySchema,
  MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerCollectionResponseSchema,
  MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema,
  MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema,
  MicrosoftGraphCrossTenantAccessPolicySchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFeatureRolloutPolicyCollectionResponseSchema,
  MicrosoftGraphFeatureRolloutPolicySchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicySchema,
  MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema,
  MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema,
  MicrosoftGraphPermissionGrantConditionSetSchema,
  MicrosoftGraphPermissionGrantPolicyCollectionResponseSchema,
  MicrosoftGraphPermissionGrantPolicySchema,
  MicrosoftGraphPolicyRootSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenIssuancePolicySchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicySchema,
  MicrosoftGraphUnifiedRoleManagementPolicyAssignmentCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
  MicrosoftGraphUnifiedRoleManagementPolicySchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPolicies: t.procedure
    .input(
      type({
        '$select?': type(
          type.enumerated(
            'id',
            'authenticationMethodsPolicy',
            'authenticationFlowsPolicy',
            'activityBasedTimeoutPolicies',
            'authorizationPolicy',
            'claimsMappingPolicies',
            'crossTenantAccessPolicy',
            'homeRealmDiscoveryPolicies',
            'permissionGrantPolicies',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
            'featureRolloutPolicies',
            'adminConsentRequestPolicy',
            'conditionalAccessPolicies',
            'identitySecurityDefaultsEnforcementPolicy',
            'roleManagementPolicies',
            'roleManagementPolicyAssignments',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'authenticationMethodsPolicy',
            'authenticationFlowsPolicy',
            'activityBasedTimeoutPolicies',
            'authorizationPolicy',
            'claimsMappingPolicies',
            'crossTenantAccessPolicy',
            'homeRealmDiscoveryPolicies',
            'permissionGrantPolicies',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
            'featureRolloutPolicies',
            'adminConsentRequestPolicy',
            'conditionalAccessPolicies',
            'identitySecurityDefaultsEnforcementPolicy',
            'roleManagementPolicies',
            'roleManagementPolicyAssignments',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPolicyRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPolicies: t.procedure
    .input(MicrosoftGraphPolicyRootSchema)
    .output(MicrosoftGraphPolicyRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphActivityBasedTimeoutPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesActivityBasedTimeoutPolicies: t.procedure
    .input(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      type({
        'activityBasedTimeoutPolicy-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(type({ 'activityBasedTimeoutPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesActivityBasedTimeoutPoliciesActivityBasedTimeoutPolicyId: t.procedure
    .input(
      type({
        'activityBasedTimeoutPolicy-id': 'string',
        body: MicrosoftGraphActivityBasedTimeoutPolicySchema,
      }),
    )
    .output(MicrosoftGraphActivityBasedTimeoutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAdminConsentRequestPolicy: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'isEnabled' | 'notifyReviewers' | 'remindersEnabled' | 'requestDurationInDays' | 'reviewers' | 'version'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAdminConsentRequestPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAdminConsentRequestPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAdminConsentRequestPolicy: t.procedure
    .input(MicrosoftGraphAdminConsentRequestPolicySchema)
    .output(MicrosoftGraphAdminConsentRequestPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationFlowsPolicy: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'description' | 'displayName' | 'selfServiceSignUp'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuthenticationFlowsPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthenticationFlowsPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthenticationFlowsPolicy: t.procedure
    .input(MicrosoftGraphAuthenticationFlowsPolicySchema)
    .output(MicrosoftGraphAuthenticationFlowsPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicy: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'policyVersion' | 'reconfirmationInDays' | 'registrationEnforcement' | 'authenticationMethodConfigurations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'authenticationMethodConfigurations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthenticationMethodsPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthenticationMethodsPolicy: t.procedure
    .input(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'state' | 'state desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'state'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        type({
          'authenticationMethodConfiguration-id': 'string',
          '$select?': type("'id' | 'state'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure.input(type({ 'authenticationMethodConfiguration-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        type({
          'authenticationMethodConfiguration-id': 'string',
          body: MicrosoftGraphAuthenticationMethodConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesAuthorizationPolicy: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'allowedToSignUpEmailBasedSubscriptions' | 'allowedToUseSSPR' | 'allowEmailVerifiedUsersToJoinOrganization' | 'allowInvitesFrom' | 'blockMsolPowerShell' | 'defaultUserRolePermissions' | 'guestUserRoleId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuthorizationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAuthorizationPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesAuthorizationPolicy: t.procedure
    .input(MicrosoftGraphAuthorizationPolicySchema)
    .output(MicrosoftGraphAuthorizationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesClaimsMappingPolicies: t.procedure
    .input(MicrosoftGraphClaimsMappingPolicySchema)
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      type({
        'claimsMappingPolicy-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(type({ 'claimsMappingPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesClaimsMappingPoliciesClaimsMappingPolicyId: t.procedure
    .input(
      type({ 'claimsMappingPolicy-id': 'string', body: MicrosoftGraphClaimsMappingPolicySchema }),
    )
    .output(MicrosoftGraphClaimsMappingPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'conditions',
            'conditions desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'grantControls',
            'grantControls desc',
            'modifiedDateTime',
            'modifiedDateTime desc',
            'sessionControls',
            'sessionControls desc',
            'state',
            'state desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'conditions' | 'createdDateTime' | 'description' | 'displayName' | 'grantControls' | 'modifiedDateTime' | 'sessionControls' | 'state'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesConditionalAccessPolicies: t.procedure
    .input(MicrosoftGraphConditionalAccessPolicySchema)
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      type({
        'conditionalAccessPolicy-id': 'string',
        '$select?': type(
          "'id' | 'conditions' | 'createdDateTime' | 'description' | 'displayName' | 'grantControls' | 'modifiedDateTime' | 'sessionControls' | 'state'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(type({ 'conditionalAccessPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      type({
        'conditionalAccessPolicy-id': 'string',
        body: MicrosoftGraphConditionalAccessPolicySchema,
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicy: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'allowedCloudEndpoints' | 'default' | 'partners'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'default' | 'partners'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphCrossTenantAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesCrossTenantAccessPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesCrossTenantAccessPolicy: t.procedure
    .input(MicrosoftGraphCrossTenantAccessPolicySchema)
    .output(MicrosoftGraphCrossTenantAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyDefault: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'b2bCollaborationInbound' | 'b2bCollaborationOutbound' | 'b2bDirectConnectInbound' | 'b2bDirectConnectOutbound' | 'inboundTrust' | 'isServiceDefault'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesCrossTenantAccessPolicyDefault: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesCrossTenantAccessPolicyDefault: t.procedure
    .input(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema)
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesCrossTenantAccessPolicyDefaultMicrosoftGraphResetToSystemDefault:
    t.procedure.mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartners: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'b2bCollaborationInbound' | 'b2bCollaborationInbound desc' | 'b2bCollaborationOutbound' | 'b2bCollaborationOutbound desc' | 'b2bDirectConnectInbound' | 'b2bDirectConnectInbound desc' | 'b2bDirectConnectOutbound' | 'b2bDirectConnectOutbound desc' | 'inboundTrust' | 'inboundTrust desc' | 'isServiceProvider' | 'isServiceProvider desc' | 'tenantId' | 'tenantId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'b2bCollaborationInbound' | 'b2bCollaborationOutbound' | 'b2bDirectConnectInbound' | 'b2bDirectConnectOutbound' | 'inboundTrust' | 'isServiceProvider' | 'tenantId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesCrossTenantAccessPolicyPartners: t.procedure
    .input(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
    .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartnersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        type({
          'crossTenantAccessPolicyConfigurationPartner-tenantId': 'string',
          '$select?': type(
            "'b2bCollaborationInbound' | 'b2bCollaborationOutbound' | 'b2bDirectConnectInbound' | 'b2bDirectConnectOutbound' | 'inboundTrust' | 'isServiceProvider' | 'tenantId'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(type({ 'crossTenantAccessPolicyConfigurationPartner-tenantId': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesCrossTenantAccessPolicyPartnersCrossTenantAccessPolicyConfigurationPartnerTenantId:
    t.procedure
      .input(
        type({
          'crossTenantAccessPolicyConfigurationPartner-tenantId': 'string',
          '@odata.type': 'string',
          'b2bCollaborationInbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
            .or(type(type({})).or('null'))
            .describe(
              'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure AD B2B collaboration.',
            ),
          'b2bCollaborationOutbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
            .or(type(type({})).or('null'))
            .describe(
              'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B collaboration.',
            ),
          'b2bDirectConnectInbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
            .or(type(type({})).or('null'))
            .describe(
              'Defines your partner-specific configuration for users from other organizations accessing your resources via Azure B2B direct connect.',
            ),
          'b2bDirectConnectOutbound?': type(MicrosoftGraphCrossTenantAccessPolicyB2BSettingSchema)
            .or(type(type({})).or('null'))
            .describe(
              'Defines your partner-specific configuration for users in your organization going outbound to access resources in another organization via Azure AD B2B direct connect.',
            ),
          'inboundTrust?': type(MicrosoftGraphCrossTenantAccessPolicyInboundTrustSchema)
            .or(type(type({})).or('null'))
            .describe(
              'Determines the partner-specific configuration for trusting other Conditional Access claims from external Azure AD organizations.',
            ),
          'isServiceProvider?': type('boolean | null').describe(
            'Identifies whether the partner-specific configuration is a Cloud Service Provider for your organization.',
          ),
          'tenantId?': type('string').describe(
            'The tenant identifier for the partner Azure AD organization. Read-only. Key.',
          ),
        }),
      )
      .output(MicrosoftGraphCrossTenantAccessPolicyConfigurationPartnerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesFeatureRolloutPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'feature' | 'feature desc' | 'isAppliedToOrganization' | 'isAppliedToOrganization desc' | 'isEnabled' | 'isEnabled desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'feature' | 'isAppliedToOrganization' | 'isEnabled' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphFeatureRolloutPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPolicies: t.procedure
    .input(MicrosoftGraphFeatureRolloutPolicySchema)
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      type({
        'featureRolloutPolicy-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'feature' | 'isAppliedToOrganization' | 'isEnabled' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(type({ 'featureRolloutPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyId: t.procedure
    .input(
      type({ 'featureRolloutPolicy-id': 'string', body: MicrosoftGraphFeatureRolloutPolicySchema }),
    )
    .output(MicrosoftGraphFeatureRolloutPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(
      type({
        'featureRolloutPolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesTo: t.procedure
    .input(type({ 'featureRolloutPolicy-id': 'string', body: MicrosoftGraphDirectoryObjectSchema }))
    .output(MicrosoftGraphDirectoryObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToCount: t.procedure
    .input(
      type({ 'featureRolloutPolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(
      type({
        'featureRolloutPolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToRef: t.procedure
    .input(type({ 'featureRolloutPolicy-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        type({ 'featureRolloutPolicy-id': 'string', 'isSyncedFromOnPremises?': 'boolean | null' }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphGetByIds:
    t.procedure
      .input(
        type({
          'featureRolloutPolicy-id': 'string',
          'ids?': 'string[]',
          'types?': type('string | null').array(),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        type({
          'featureRolloutPolicy-id': 'string',
          'displayName?': 'string | null',
          'entityType?': 'string | null',
          'mailNickname?': 'string | null',
          'onBehalfOfUserId?': type(
            type('string.uuid').and(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ).or('null'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesFeatureRolloutPoliciesFeatureRolloutPolicyIdAppliesToDirectoryObjectIdRef:
    t.procedure
      .input(
        type({
          'featureRolloutPolicy-id': 'string',
          'directoryObject-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesHomeRealmDiscoveryPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesHomeRealmDiscoveryPolicies: t.procedure
    .input(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      type({
        'homeRealmDiscoveryPolicy-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(type({ 'homeRealmDiscoveryPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      type({
        'homeRealmDiscoveryPolicy-id': 'string',
        body: MicrosoftGraphHomeRealmDiscoveryPolicySchema,
      }),
    )
    .output(MicrosoftGraphHomeRealmDiscoveryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'deletedDateTime' | 'description' | 'displayName' | 'isEnabled'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoliciesIdentitySecurityDefaultsEnforcementPolicy: t.procedure
    .input(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema)
    .output(MicrosoftGraphIdentitySecurityDefaultsEnforcementPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'excludes' | 'includes'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'excludes' | 'includes'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPermissionGrantPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPolicies: t.procedure
    .input(MicrosoftGraphPermissionGrantPolicySchema)
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      type({
        'permissionGrantPolicy-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'excludes' | 'includes'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'excludes' | 'includes'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(type({ 'permissionGrantPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyId: t.procedure
    .input(
      type({
        'permissionGrantPolicy-id': 'string',
        body: MicrosoftGraphPermissionGrantPolicySchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      type({
        'permissionGrantPolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'clientApplicationIds',
            'clientApplicationIds desc',
            'clientApplicationPublisherIds',
            'clientApplicationPublisherIds desc',
            'clientApplicationsFromVerifiedPublisherOnly',
            'clientApplicationsFromVerifiedPublisherOnly desc',
            'clientApplicationTenantIds',
            'clientApplicationTenantIds desc',
            'permissionClassification',
            'permissionClassification desc',
            'permissions',
            'permissions desc',
            'permissionType',
            'permissionType desc',
            'resourceApplication',
            'resourceApplication desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludes: t.procedure
    .input(
      type({
        'permissionGrantPolicy-id': 'string',
        body: MicrosoftGraphPermissionGrantConditionSetSchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesCount: t.procedure
    .input(
      type({ 'permissionGrantPolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        type({
          'permissionGrantPolicy-id': 'string',
          'permissionGrantConditionSet-id': 'string',
          '$select?': type(
            "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        type({ 'permissionGrantPolicy-id': 'string', 'permissionGrantConditionSet-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdExcludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        type({
          'permissionGrantPolicy-id': 'string',
          'permissionGrantConditionSet-id': 'string',
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      type({
        'permissionGrantPolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'clientApplicationIds',
            'clientApplicationIds desc',
            'clientApplicationPublisherIds',
            'clientApplicationPublisherIds desc',
            'clientApplicationsFromVerifiedPublisherOnly',
            'clientApplicationsFromVerifiedPublisherOnly desc',
            'clientApplicationTenantIds',
            'clientApplicationTenantIds desc',
            'permissionClassification',
            'permissionClassification desc',
            'permissions',
            'permissions desc',
            'permissionType',
            'permissionType desc',
            'resourceApplication',
            'resourceApplication desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludes: t.procedure
    .input(
      type({
        'permissionGrantPolicy-id': 'string',
        body: MicrosoftGraphPermissionGrantConditionSetSchema,
      }),
    )
    .output(MicrosoftGraphPermissionGrantConditionSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesCount: t.procedure
    .input(
      type({ 'permissionGrantPolicy-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        type({
          'permissionGrantPolicy-id': 'string',
          'permissionGrantConditionSet-id': 'string',
          '$select?': type(
            "'id' | 'clientApplicationIds' | 'clientApplicationPublisherIds' | 'clientApplicationsFromVerifiedPublisherOnly' | 'clientApplicationTenantIds' | 'permissionClassification' | 'permissions' | 'permissionType' | 'resourceApplication'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        type({ 'permissionGrantPolicy-id': 'string', 'permissionGrantConditionSet-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesPermissionGrantPoliciesPermissionGrantPolicyIdIncludesPermissionGrantConditionSetId:
    t.procedure
      .input(
        type({
          'permissionGrantPolicy-id': 'string',
          'permissionGrantConditionSet-id': 'string',
          body: MicrosoftGraphPermissionGrantConditionSetSchema,
        }),
      )
      .output(MicrosoftGraphPermissionGrantConditionSetSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'scopeId' | 'scopeId desc' | 'scopeType' | 'scopeType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isOrganizationDefault' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'scopeId' | 'scopeType' | 'effectiveRules' | 'rules'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'effectiveRules' | 'rules'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPolicies: t.procedure
    .input(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isOrganizationDefault' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'scopeId' | 'scopeType' | 'effectiveRules' | 'rules'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'effectiveRules' | 'rules'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(type({ 'unifiedRoleManagementPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyId: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        body: MicrosoftGraphUnifiedRoleManagementPolicySchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'target' | 'target desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRules: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesCount: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        type({
          'unifiedRoleManagementPolicy-id': 'string',
          'unifiedRoleManagementPolicyRule-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        type({
          'unifiedRoleManagementPolicy-id': 'string',
          'unifiedRoleManagementPolicyRule-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdEffectiveRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        type({
          'unifiedRoleManagementPolicy-id': 'string',
          'unifiedRoleManagementPolicyRule-id': 'string',
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'target' | 'target desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRules: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesCount: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicy-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        type({
          'unifiedRoleManagementPolicy-id': 'string',
          'unifiedRoleManagementPolicyRule-id': 'string',
          '$select?': type("'id' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        type({
          'unifiedRoleManagementPolicy-id': 'string',
          'unifiedRoleManagementPolicyRule-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPoliciesRoleManagementPoliciesUnifiedRoleManagementPolicyIdRulesUnifiedRoleManagementPolicyRuleId:
    t.procedure
      .input(
        type({
          'unifiedRoleManagementPolicy-id': 'string',
          'unifiedRoleManagementPolicyRule-id': 'string',
          body: MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicyRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesRoleManagementPolicyAssignments: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'policyId' | 'policyId desc' | 'roleDefinitionId' | 'roleDefinitionId desc' | 'scopeId' | 'scopeId desc' | 'scopeType' | 'scopeType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'policyId' | 'roleDefinitionId' | 'scopeId' | 'scopeType' | 'policy'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesRoleManagementPolicyAssignments: t.procedure
    .input(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicyAssignment-id': 'string',
        '$select?': type(
          "'id' | 'policyId' | 'roleDefinitionId' | 'scopeId' | 'scopeType' | 'policy'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(type({ 'unifiedRoleManagementPolicyAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentId: t.procedure
    .input(
      type({
        'unifiedRoleManagementPolicyAssignment-id': 'string',
        body: MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleManagementPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesRoleManagementPolicyAssignmentsUnifiedRoleManagementPolicyAssignmentIdPolicy:
    t.procedure
      .input(
        type({
          'unifiedRoleManagementPolicyAssignment-id': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isOrganizationDefault' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'scopeId' | 'scopeType' | 'effectiveRules' | 'rules'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'effectiveRules' | 'rules'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleManagementPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPoliciesTokenIssuancePolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesTokenIssuancePolicies: t.procedure
    .input(MicrosoftGraphTokenIssuancePolicySchema)
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenIssuancePoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      type({
        'tokenIssuancePolicy-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(type({ 'tokenIssuancePolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      type({ 'tokenIssuancePolicy-id': 'string', body: MicrosoftGraphTokenIssuancePolicySchema }),
    )
    .output(MicrosoftGraphTokenIssuancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'definition' | 'definition desc' | 'isOrganizationDefault' | 'isOrganizationDefault desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesTokenLifetimePolicies: t.procedure
    .input(MicrosoftGraphTokenLifetimePolicySchema)
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      type({
        'tokenLifetimePolicy-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'definition' | 'isOrganizationDefault' | 'appliesTo'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appliesTo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(type({ 'tokenLifetimePolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      type({ 'tokenLifetimePolicy-id': 'string', body: MicrosoftGraphTokenLifetimePolicySchema }),
    )
    .output(MicrosoftGraphTokenLifetimePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
