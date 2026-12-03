import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphClaimsMappingPolicyCollectionResponseSchema,
  MicrosoftGraphDelegatedPermissionClassificationCollectionResponseSchema,
  MicrosoftGraphDelegatedPermissionClassificationSchema,
  MicrosoftGraphDeviceCollectionResponseSchema,
  MicrosoftGraphDeviceSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema,
  MicrosoftGraphFederatedIdentityCredentialSchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphPasswordCredentialSchema,
  MicrosoftGraphSelfSignedCertificateSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenIssuancePolicySchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicySchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const servicePrincipalsRouter = t.router({
  getServicePrincipals: t.procedure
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
            'deletedDateTime',
            'deletedDateTime desc',
            'accountEnabled',
            'accountEnabled desc',
            'addIns',
            'addIns desc',
            'alternativeNames',
            'alternativeNames desc',
            'appDescription',
            'appDescription desc',
            'appDisplayName',
            'appDisplayName desc',
            'appId',
            'appId desc',
            'applicationTemplateId',
            'applicationTemplateId desc',
            'appOwnerOrganizationId',
            'appOwnerOrganizationId desc',
            'appRoleAssignmentRequired',
            'appRoleAssignmentRequired desc',
            'appRoles',
            'appRoles desc',
            'description',
            'description desc',
            'disabledByMicrosoftStatus',
            'disabledByMicrosoftStatus desc',
            'displayName',
            'displayName desc',
            'homepage',
            'homepage desc',
            'info',
            'info desc',
            'keyCredentials',
            'keyCredentials desc',
            'loginUrl',
            'loginUrl desc',
            'logoutUrl',
            'logoutUrl desc',
            'notes',
            'notes desc',
            'notificationEmailAddresses',
            'notificationEmailAddresses desc',
            'oauth2PermissionScopes',
            'oauth2PermissionScopes desc',
            'passwordCredentials',
            'passwordCredentials desc',
            'preferredSingleSignOnMode',
            'preferredSingleSignOnMode desc',
            'preferredTokenSigningKeyThumbprint',
            'preferredTokenSigningKeyThumbprint desc',
            'replyUrls',
            'replyUrls desc',
            'resourceSpecificApplicationPermissions',
            'resourceSpecificApplicationPermissions desc',
            'samlSingleSignOnSettings',
            'samlSingleSignOnSettings desc',
            'servicePrincipalNames',
            'servicePrincipalNames desc',
            'servicePrincipalType',
            'servicePrincipalType desc',
            'signInAudience',
            'signInAudience desc',
            'tags',
            'tags desc',
            'tokenEncryptionKeyId',
            'tokenEncryptionKeyId desc',
            'verifiedPublisher',
            'verifiedPublisher desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'addIns',
            'alternativeNames',
            'appDescription',
            'appDisplayName',
            'appId',
            'applicationTemplateId',
            'appOwnerOrganizationId',
            'appRoleAssignmentRequired',
            'appRoles',
            'description',
            'disabledByMicrosoftStatus',
            'displayName',
            'homepage',
            'info',
            'keyCredentials',
            'loginUrl',
            'logoutUrl',
            'notes',
            'notificationEmailAddresses',
            'oauth2PermissionScopes',
            'passwordCredentials',
            'preferredSingleSignOnMode',
            'preferredTokenSigningKeyThumbprint',
            'replyUrls',
            'resourceSpecificApplicationPermissions',
            'samlSingleSignOnSettings',
            'servicePrincipalNames',
            'servicePrincipalType',
            'signInAudience',
            'tags',
            'tokenEncryptionKeyId',
            'verifiedPublisher',
            'appRoleAssignedTo',
            'appRoleAssignments',
            'claimsMappingPolicies',
            'createdObjects',
            'delegatedPermissionClassifications',
            'endpoints',
            'federatedIdentityCredentials',
            'homeRealmDiscoveryPolicies',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedObjects',
            'owners',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
            'transitiveMemberOf',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appRoleAssignedTo' | 'appRoleAssignments' | 'claimsMappingPolicies' | 'createdObjects' | 'delegatedPermissionClassifications' | 'endpoints' | 'federatedIdentityCredentials' | 'homeRealmDiscoveryPolicies' | 'memberOf' | 'oauth2PermissionGrants' | 'ownedObjects' | 'owners' | 'tokenIssuancePolicies' | 'tokenLifetimePolicies' | 'transitiveMemberOf'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipals: t.procedure
    .input(MicrosoftGraphServicePrincipalSchema)
    .output(MicrosoftGraphServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsMicrosoftGraphDelta: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'addIns',
            'alternativeNames',
            'appDescription',
            'appDisplayName',
            'appId',
            'applicationTemplateId',
            'appOwnerOrganizationId',
            'appRoleAssignmentRequired',
            'appRoles',
            'description',
            'disabledByMicrosoftStatus',
            'displayName',
            'homepage',
            'info',
            'keyCredentials',
            'loginUrl',
            'logoutUrl',
            'notes',
            'notificationEmailAddresses',
            'oauth2PermissionScopes',
            'passwordCredentials',
            'preferredSingleSignOnMode',
            'preferredTokenSigningKeyThumbprint',
            'replyUrls',
            'resourceSpecificApplicationPermissions',
            'samlSingleSignOnSettings',
            'servicePrincipalNames',
            'servicePrincipalType',
            'signInAudience',
            'tags',
            'tokenEncryptionKeyId',
            'verifiedPublisher',
            'appRoleAssignedTo',
            'appRoleAssignments',
            'claimsMappingPolicies',
            'createdObjects',
            'delegatedPermissionClassifications',
            'endpoints',
            'federatedIdentityCredentials',
            'homeRealmDiscoveryPolicies',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedObjects',
            'owners',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
            'transitiveMemberOf',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'accountEnabled',
            'accountEnabled desc',
            'addIns',
            'addIns desc',
            'alternativeNames',
            'alternativeNames desc',
            'appDescription',
            'appDescription desc',
            'appDisplayName',
            'appDisplayName desc',
            'appId',
            'appId desc',
            'applicationTemplateId',
            'applicationTemplateId desc',
            'appOwnerOrganizationId',
            'appOwnerOrganizationId desc',
            'appRoleAssignmentRequired',
            'appRoleAssignmentRequired desc',
            'appRoles',
            'appRoles desc',
            'description',
            'description desc',
            'disabledByMicrosoftStatus',
            'disabledByMicrosoftStatus desc',
            'displayName',
            'displayName desc',
            'homepage',
            'homepage desc',
            'info',
            'info desc',
            'keyCredentials',
            'keyCredentials desc',
            'loginUrl',
            'loginUrl desc',
            'logoutUrl',
            'logoutUrl desc',
            'notes',
            'notes desc',
            'notificationEmailAddresses',
            'notificationEmailAddresses desc',
            'oauth2PermissionScopes',
            'oauth2PermissionScopes desc',
            'passwordCredentials',
            'passwordCredentials desc',
            'preferredSingleSignOnMode',
            'preferredSingleSignOnMode desc',
            'preferredTokenSigningKeyThumbprint',
            'preferredTokenSigningKeyThumbprint desc',
            'replyUrls',
            'replyUrls desc',
            'resourceSpecificApplicationPermissions',
            'resourceSpecificApplicationPermissions desc',
            'samlSingleSignOnSettings',
            'samlSingleSignOnSettings desc',
            'servicePrincipalNames',
            'servicePrincipalNames desc',
            'servicePrincipalType',
            'servicePrincipalType desc',
            'signInAudience',
            'signInAudience desc',
            'tags',
            'tags desc',
            'tokenEncryptionKeyId',
            'tokenEncryptionKeyId desc',
            'verifiedPublisher',
            'verifiedPublisher desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphServicePrincipalSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsMicrosoftGraphGetByIds: t.procedure
    .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsMicrosoftGraphValidateProperties: t.procedure
    .input(
      type({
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
  getServicePrincipalsServicePrincipalId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'addIns',
            'alternativeNames',
            'appDescription',
            'appDisplayName',
            'appId',
            'applicationTemplateId',
            'appOwnerOrganizationId',
            'appRoleAssignmentRequired',
            'appRoles',
            'description',
            'disabledByMicrosoftStatus',
            'displayName',
            'homepage',
            'info',
            'keyCredentials',
            'loginUrl',
            'logoutUrl',
            'notes',
            'notificationEmailAddresses',
            'oauth2PermissionScopes',
            'passwordCredentials',
            'preferredSingleSignOnMode',
            'preferredTokenSigningKeyThumbprint',
            'replyUrls',
            'resourceSpecificApplicationPermissions',
            'samlSingleSignOnSettings',
            'servicePrincipalNames',
            'servicePrincipalType',
            'signInAudience',
            'tags',
            'tokenEncryptionKeyId',
            'verifiedPublisher',
            'appRoleAssignedTo',
            'appRoleAssignments',
            'claimsMappingPolicies',
            'createdObjects',
            'delegatedPermissionClassifications',
            'endpoints',
            'federatedIdentityCredentials',
            'homeRealmDiscoveryPolicies',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedObjects',
            'owners',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
            'transitiveMemberOf',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appRoleAssignedTo' | 'appRoleAssignments' | 'claimsMappingPolicies' | 'createdObjects' | 'delegatedPermissionClassifications' | 'endpoints' | 'federatedIdentityCredentials' | 'homeRealmDiscoveryPolicies' | 'memberOf' | 'oauth2PermissionGrants' | 'ownedObjects' | 'owners' | 'tokenIssuancePolicies' | 'tokenLifetimePolicies' | 'transitiveMemberOf'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalId: t.procedure
    .input(type({ 'servicePrincipal-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalId: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', body: MicrosoftGraphServicePrincipalSchema }))
    .output(MicrosoftGraphServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'appRoleId',
            'appRoleId desc',
            'createdDateTime',
            'createdDateTime desc',
            'principalDisplayName',
            'principalDisplayName desc',
            'principalId',
            'principalId desc',
            'principalType',
            'principalType desc',
            'resourceDisplayName',
            'resourceDisplayName desc',
            'resourceId',
            'resourceId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'appRoleId' | 'createdDateTime' | 'principalDisplayName' | 'principalId' | 'principalType' | 'resourceDisplayName' | 'resourceId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignedTo: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', body: MicrosoftGraphAppRoleAssignmentSchema }))
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'appRoleAssignment-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'appRoleId' | 'createdDateTime' | 'principalDisplayName' | 'principalId' | 'principalType' | 'resourceDisplayName' | 'resourceId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', 'appRoleAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignedToAppRoleAssignmentId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'appRoleAssignment-id': 'string',
        body: MicrosoftGraphAppRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'appRoleId',
            'appRoleId desc',
            'createdDateTime',
            'createdDateTime desc',
            'principalDisplayName',
            'principalDisplayName desc',
            'principalId',
            'principalId desc',
            'principalType',
            'principalType desc',
            'resourceDisplayName',
            'resourceDisplayName desc',
            'resourceId',
            'resourceId desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'appRoleId' | 'createdDateTime' | 'principalDisplayName' | 'principalId' | 'principalType' | 'resourceDisplayName' | 'resourceId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdAppRoleAssignments: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', body: MicrosoftGraphAppRoleAssignmentSchema }))
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'appRoleAssignment-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'appRoleId' | 'createdDateTime' | 'principalDisplayName' | 'principalId' | 'principalType' | 'resourceDisplayName' | 'resourceId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', 'appRoleAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdAppRoleAssignmentsAppRoleAssignmentId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'appRoleAssignment-id': 'string',
        body: MicrosoftGraphAppRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPolicies: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdClaimsMappingPoliciesRef: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdClaimsMappingPoliciesClaimsMappingPolicyIdRef:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'claimsMappingPolicy-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjects: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdCreatedObjectsCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdCreatedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'classification' | 'classification desc' | 'permissionId' | 'permissionId desc' | 'permissionName' | 'permissionName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'classification' | 'permissionId' | 'permissionName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDelegatedPermissionClassificationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdDelegatedPermissionClassifications: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        body: MicrosoftGraphDelegatedPermissionClassificationSchema,
      }),
    )
    .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'delegatedPermissionClassification-id': 'string',
          '$select?': type("'id' | 'classification' | 'permissionId' | 'permissionName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        type({ 'servicePrincipal-id': 'string', 'delegatedPermissionClassification-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdDelegatedPermissionClassificationsDelegatedPermissionClassificationId:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'delegatedPermissionClassification-id': 'string',
          body: MicrosoftGraphDelegatedPermissionClassificationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedPermissionClassificationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'capability' | 'capability desc' | 'providerId' | 'providerId desc' | 'providerName' | 'providerName desc' | 'providerResourceId' | 'providerResourceId desc' | 'uri' | 'uri desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'capability' | 'providerId' | 'providerName' | 'providerResourceId' | 'uri'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdEndpoints: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', body: MicrosoftGraphEndpointSchema }))
    .output(MicrosoftGraphEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'endpoint-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'capability' | 'providerId' | 'providerName' | 'providerResourceId' | 'uri'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', 'endpoint-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServicePrincipalsServicePrincipalIdEndpointsEndpointId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'endpoint-id': 'string',
        body: MicrosoftGraphEndpointSchema,
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'audiences' | 'audiences desc' | 'description' | 'description desc' | 'issuer' | 'issuer desc' | 'name' | 'name desc' | 'subject' | 'subject desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'audiences' | 'description' | 'issuer' | 'name' | 'subject'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdFederatedIdentityCredentials: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        body: MicrosoftGraphFederatedIdentityCredentialSchema,
      }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'federatedIdentityCredential-id': 'string',
          '$select?': type("'id' | 'audiences' | 'description' | 'issuer' | 'name' | 'subject'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphFederatedIdentityCredentialSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(type({ 'servicePrincipal-id': 'string', 'federatedIdentityCredential-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchServicePrincipalsServicePrincipalIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'federatedIdentityCredential-id': 'string',
          body: MicrosoftGraphFederatedIdentityCredentialSchema,
        }),
      )
      .output(MicrosoftGraphFederatedIdentityCredentialSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPolicies: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesRef: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyIdRef:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'homeRealmDiscoveryPolicy-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOf: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdMemberOfCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphOrgContactSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddKey: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'keyCredential?': MicrosoftGraphKeyCredentialSchema,
        'passwordCredential?': type(MicrosoftGraphPasswordCredentialSchema).or(
          type(type({})).or('null'),
        ),
        'proof?': 'string',
      }),
    )
    .output(MicrosoftGraphKeyCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddPassword: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'passwordCredential?': type(MicrosoftGraphPasswordCredentialSchema).or(
          type(type({})).or('null'),
        ),
      }),
    )
    .output(MicrosoftGraphPasswordCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphAddTokenSigningCertificate: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'displayName?': 'string | null',
        'endDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          ),
        ).or('null'),
      }),
    )
    .output(MicrosoftGraphSelfSignedCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', 'groupIds?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', 'ids?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemoveKey: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'keyId?': type('string.uuid').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'proof?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRemovePassword: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'keyId?': type('string.uuid').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicePrincipalsServicePrincipalIdMicrosoftGraphRestore: t.procedure
    .input(type({ 'servicePrincipal-id': 'string' }))
    .output(type(MicrosoftGraphDirectoryObjectSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrants: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'clientId' | 'clientId desc' | 'consentType' | 'consentType desc' | 'principalId' | 'principalId desc' | 'resourceId' | 'resourceId desc' | 'scope' | 'scope desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'oAuth2PermissionGrant-id': 'string',
        '$select?': type(
          "'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjects: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdOwnedObjectsCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphAppRoleAssignmentCount:
    t.procedure
      .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplication: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphApplicationCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphEndpointCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphGroupCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAppRoleAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphEndpoint:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEndpointSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnedObjectsDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwners: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdOwnersCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  postServicePrincipalsServicePrincipalIdOwnersRef: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUser: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersMicrosoftGraphUserCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdRef: t.procedure
    .input(
      type({ 'servicePrincipal-id': 'string', 'directoryObject-id': 'string', '@id?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAppRoleAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenIssuancePolicies: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenIssuancePoliciesTokenIssuancePolicyId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdTokenLifetimePolicies: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTokenLifetimePoliciesTokenLifetimePolicyId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOf: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphApplicationCount:
    t.procedure
      .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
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
      .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount:
    t.procedure
      .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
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
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(type({ 'servicePrincipal-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      type({
        'servicePrincipal-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphApplicationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDeviceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphOrgContactSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphServicePrincipalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getServicePrincipalsServicePrincipalIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser:
    t.procedure
      .input(
        type({
          'servicePrincipal-id': 'string',
          'directoryObject-id': 'string',
          '$select?': type("'id' | 'deletedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphUserSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
