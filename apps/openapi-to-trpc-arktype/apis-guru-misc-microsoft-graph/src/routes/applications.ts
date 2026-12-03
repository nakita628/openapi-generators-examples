import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionPropertyCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphFederatedIdentityCredentialCollectionResponseSchema,
  MicrosoftGraphFederatedIdentityCredentialSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicyCollectionResponseSchema,
  MicrosoftGraphHomeRealmDiscoveryPolicySchema,
  MicrosoftGraphKeyCredentialSchema,
  MicrosoftGraphPasswordCredentialSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphTokenIssuancePolicyCollectionResponseSchema,
  MicrosoftGraphTokenLifetimePolicyCollectionResponseSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplications: t.procedure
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
            'addIns',
            'addIns desc',
            'api',
            'api desc',
            'appId',
            'appId desc',
            'applicationTemplateId',
            'applicationTemplateId desc',
            'appRoles',
            'appRoles desc',
            'certification',
            'certification desc',
            'createdDateTime',
            'createdDateTime desc',
            'defaultRedirectUri',
            'defaultRedirectUri desc',
            'description',
            'description desc',
            'disabledByMicrosoftStatus',
            'disabledByMicrosoftStatus desc',
            'displayName',
            'displayName desc',
            'groupMembershipClaims',
            'groupMembershipClaims desc',
            'identifierUris',
            'identifierUris desc',
            'info',
            'info desc',
            'isDeviceOnlyAuthSupported',
            'isDeviceOnlyAuthSupported desc',
            'isFallbackPublicClient',
            'isFallbackPublicClient desc',
            'keyCredentials',
            'keyCredentials desc',
            'logo',
            'logo desc',
            'notes',
            'notes desc',
            'oauth2RequirePostResponse',
            'oauth2RequirePostResponse desc',
            'optionalClaims',
            'optionalClaims desc',
            'parentalControlSettings',
            'parentalControlSettings desc',
            'passwordCredentials',
            'passwordCredentials desc',
            'publicClient',
            'publicClient desc',
            'publisherDomain',
            'publisherDomain desc',
            'requestSignatureVerification',
            'requestSignatureVerification desc',
            'requiredResourceAccess',
            'requiredResourceAccess desc',
            'samlMetadataUrl',
            'samlMetadataUrl desc',
            'serviceManagementReference',
            'serviceManagementReference desc',
            'signInAudience',
            'signInAudience desc',
            'spa',
            'spa desc',
            'tags',
            'tags desc',
            'tokenEncryptionKeyId',
            'tokenEncryptionKeyId desc',
            'verifiedPublisher',
            'verifiedPublisher desc',
            'web',
            'web desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'addIns',
            'api',
            'appId',
            'applicationTemplateId',
            'appRoles',
            'certification',
            'createdDateTime',
            'defaultRedirectUri',
            'description',
            'disabledByMicrosoftStatus',
            'displayName',
            'groupMembershipClaims',
            'identifierUris',
            'info',
            'isDeviceOnlyAuthSupported',
            'isFallbackPublicClient',
            'keyCredentials',
            'logo',
            'notes',
            'oauth2RequirePostResponse',
            'optionalClaims',
            'parentalControlSettings',
            'passwordCredentials',
            'publicClient',
            'publisherDomain',
            'requestSignatureVerification',
            'requiredResourceAccess',
            'samlMetadataUrl',
            'serviceManagementReference',
            'signInAudience',
            'spa',
            'tags',
            'tokenEncryptionKeyId',
            'verifiedPublisher',
            'web',
            'createdOnBehalfOf',
            'extensionProperties',
            'federatedIdentityCredentials',
            'homeRealmDiscoveryPolicies',
            'owners',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdOnBehalfOf' | 'extensionProperties' | 'federatedIdentityCredentials' | 'homeRealmDiscoveryPolicies' | 'owners' | 'tokenIssuancePolicies' | 'tokenLifetimePolicies'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(MicrosoftGraphApplicationSchema)
    .output(MicrosoftGraphApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsMicrosoftGraphDelta: t.procedure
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
            'addIns',
            'api',
            'appId',
            'applicationTemplateId',
            'appRoles',
            'certification',
            'createdDateTime',
            'defaultRedirectUri',
            'description',
            'disabledByMicrosoftStatus',
            'displayName',
            'groupMembershipClaims',
            'identifierUris',
            'info',
            'isDeviceOnlyAuthSupported',
            'isFallbackPublicClient',
            'keyCredentials',
            'logo',
            'notes',
            'oauth2RequirePostResponse',
            'optionalClaims',
            'parentalControlSettings',
            'passwordCredentials',
            'publicClient',
            'publisherDomain',
            'requestSignatureVerification',
            'requiredResourceAccess',
            'samlMetadataUrl',
            'serviceManagementReference',
            'signInAudience',
            'spa',
            'tags',
            'tokenEncryptionKeyId',
            'verifiedPublisher',
            'web',
            'createdOnBehalfOf',
            'extensionProperties',
            'federatedIdentityCredentials',
            'homeRealmDiscoveryPolicies',
            'owners',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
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
            'addIns',
            'addIns desc',
            'api',
            'api desc',
            'appId',
            'appId desc',
            'applicationTemplateId',
            'applicationTemplateId desc',
            'appRoles',
            'appRoles desc',
            'certification',
            'certification desc',
            'createdDateTime',
            'createdDateTime desc',
            'defaultRedirectUri',
            'defaultRedirectUri desc',
            'description',
            'description desc',
            'disabledByMicrosoftStatus',
            'disabledByMicrosoftStatus desc',
            'displayName',
            'displayName desc',
            'groupMembershipClaims',
            'groupMembershipClaims desc',
            'identifierUris',
            'identifierUris desc',
            'info',
            'info desc',
            'isDeviceOnlyAuthSupported',
            'isDeviceOnlyAuthSupported desc',
            'isFallbackPublicClient',
            'isFallbackPublicClient desc',
            'keyCredentials',
            'keyCredentials desc',
            'logo',
            'logo desc',
            'notes',
            'notes desc',
            'oauth2RequirePostResponse',
            'oauth2RequirePostResponse desc',
            'optionalClaims',
            'optionalClaims desc',
            'parentalControlSettings',
            'parentalControlSettings desc',
            'passwordCredentials',
            'passwordCredentials desc',
            'publicClient',
            'publicClient desc',
            'publisherDomain',
            'publisherDomain desc',
            'requestSignatureVerification',
            'requestSignatureVerification desc',
            'requiredResourceAccess',
            'requiredResourceAccess desc',
            'samlMetadataUrl',
            'samlMetadataUrl desc',
            'serviceManagementReference',
            'serviceManagementReference desc',
            'signInAudience',
            'signInAudience desc',
            'spa',
            'spa desc',
            'tags',
            'tags desc',
            'tokenEncryptionKeyId',
            'tokenEncryptionKeyId desc',
            'verifiedPublisher',
            'verifiedPublisher desc',
            'web',
            'web desc',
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
            type(MicrosoftGraphApplicationSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsMicrosoftGraphGetByIds: t.procedure
    .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsMicrosoftGraphValidateProperties: t.procedure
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
  getApplicationsApplicationId: t.procedure
    .input(
      type({
        'application-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'addIns',
            'api',
            'appId',
            'applicationTemplateId',
            'appRoles',
            'certification',
            'createdDateTime',
            'defaultRedirectUri',
            'description',
            'disabledByMicrosoftStatus',
            'displayName',
            'groupMembershipClaims',
            'identifierUris',
            'info',
            'isDeviceOnlyAuthSupported',
            'isFallbackPublicClient',
            'keyCredentials',
            'logo',
            'notes',
            'oauth2RequirePostResponse',
            'optionalClaims',
            'parentalControlSettings',
            'passwordCredentials',
            'publicClient',
            'publisherDomain',
            'requestSignatureVerification',
            'requiredResourceAccess',
            'samlMetadataUrl',
            'serviceManagementReference',
            'signInAudience',
            'spa',
            'tags',
            'tokenEncryptionKeyId',
            'verifiedPublisher',
            'web',
            'createdOnBehalfOf',
            'extensionProperties',
            'federatedIdentityCredentials',
            'homeRealmDiscoveryPolicies',
            'owners',
            'tokenIssuancePolicies',
            'tokenLifetimePolicies',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'createdOnBehalfOf' | 'extensionProperties' | 'federatedIdentityCredentials' | 'homeRealmDiscoveryPolicies' | 'owners' | 'tokenIssuancePolicies' | 'tokenLifetimePolicies'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(type({ 'application-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(type({ 'application-id': 'string', body: MicrosoftGraphApplicationSchema }))
    .output(MicrosoftGraphApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdCreatedOnBehalfOf: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdExtensionProperties: t.procedure
    .input(
      type({
        'application-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'appDisplayName' | 'appDisplayName desc' | 'dataType' | 'dataType desc' | 'isSyncedFromOnPremises' | 'isSyncedFromOnPremises desc' | 'name' | 'name desc' | 'targetObjects' | 'targetObjects desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'appDisplayName' | 'dataType' | 'isSyncedFromOnPremises' | 'name' | 'targetObjects'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExtensionPropertyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdExtensionProperties: t.procedure
    .input(type({ 'application-id': 'string', body: MicrosoftGraphExtensionPropertySchema }))
    .output(MicrosoftGraphExtensionPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionPropertiesCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(
      type({
        'application-id': 'string',
        'extensionProperty-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'appDisplayName' | 'dataType' | 'isSyncedFromOnPremises' | 'name' | 'targetObjects'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExtensionPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(type({ 'application-id': 'string', 'extensionProperty-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdExtensionPropertiesExtensionPropertyId: t.procedure
    .input(
      type({
        'application-id': 'string',
        'extensionProperty-id': 'string',
        body: MicrosoftGraphExtensionPropertySchema,
      }),
    )
    .output(MicrosoftGraphExtensionPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentials: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  postApplicationsApplicationIdFederatedIdentityCredentials: t.procedure
    .input(
      type({ 'application-id': 'string', body: MicrosoftGraphFederatedIdentityCredentialSchema }),
    )
    .output(MicrosoftGraphFederatedIdentityCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentialsCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  deleteApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(type({ 'application-id': 'string', 'federatedIdentityCredential-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApplicationsApplicationIdFederatedIdentityCredentialsFederatedIdentityCredentialId:
    t.procedure
      .input(
        type({
          'application-id': 'string',
          'federatedIdentityCredential-id': 'string',
          body: MicrosoftGraphFederatedIdentityCredentialSchema,
        }),
      )
      .output(MicrosoftGraphFederatedIdentityCredentialSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationIdHomeRealmDiscoveryPolicies: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdHomeRealmDiscoveryPoliciesCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdHomeRealmDiscoveryPoliciesHomeRealmDiscoveryPolicyId: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdLogo: t.procedure
    .input(type({ 'application-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsApplicationIdLogo: t.procedure
    .input(type({ 'application-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphAddKey: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  postApplicationsApplicationIdMicrosoftGraphAddPassword: t.procedure
    .input(
      type({
        'application-id': 'string',
        'passwordCredential?': type(MicrosoftGraphPasswordCredentialSchema).or(
          type(type({})).or('null'),
        ),
      }),
    )
    .output(MicrosoftGraphPasswordCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(type({ 'application-id': 'string', 'groupIds?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(type({ 'application-id': 'string', 'ids?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(type({ 'application-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(type({ 'application-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRemoveKey: t.procedure
    .input(
      type({
        'application-id': 'string',
        'keyId?': type('string.uuid').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
        'proof?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRemovePassword: t.procedure
    .input(
      type({
        'application-id': 'string',
        'keyId?': type('string.uuid').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphRestore: t.procedure
    .input(type({ 'application-id': 'string' }))
    .output(type(MicrosoftGraphDirectoryObjectSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphSetVerifiedPublisher: t.procedure
    .input(type({ 'application-id': 'string', 'verifiedPublisherId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdMicrosoftGraphUnsetVerifiedPublisher: t.procedure
    .input(type({ 'application-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwners: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersRef: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  postApplicationsApplicationIdOwnersRef: t.procedure
    .input(type({ 'application-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersMicrosoftGraphUser: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersMicrosoftGraphUserCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdOwnersDirectoryObjectIdRef: t.procedure
    .input(type({ 'application-id': 'string', 'directoryObject-id': 'string', '@id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdTokenIssuancePolicies: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdTokenIssuancePoliciesCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenIssuancePoliciesRef: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  postApplicationsApplicationIdTokenIssuancePoliciesRef: t.procedure
    .input(type({ 'application-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdTokenIssuancePoliciesTokenIssuancePolicyIdRef: t.procedure
    .input(
      type({ 'application-id': 'string', 'tokenIssuancePolicy-id': 'string', '@id?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePolicies: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  getApplicationsApplicationIdTokenLifetimePoliciesCount: t.procedure
    .input(type({ 'application-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTokenLifetimePoliciesRef: t.procedure
    .input(
      type({
        'application-id': 'string',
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
  postApplicationsApplicationIdTokenLifetimePoliciesRef: t.procedure
    .input(type({ 'application-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdTokenLifetimePoliciesTokenLifetimePolicyIdRef: t.procedure
    .input(
      type({ 'application-id': 'string', 'tokenLifetimePolicy-id': 'string', '@id?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
