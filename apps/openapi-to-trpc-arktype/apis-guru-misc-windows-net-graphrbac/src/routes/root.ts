import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ADGroupSchema,
  AppRoleAssignmentListResultSchema,
  ApplicationListResultSchema,
  ApplicationSchema,
  CheckGroupMembershipResultSchema,
  DirectoryObjectListResultSchema,
  DomainListResultSchema,
  DomainSchema,
  GroupGetMemberGroupsResultSchema,
  GroupListResultSchema,
  KeyCredentialListResultSchema,
  KeyCredentialSchema,
  OAuth2PermissionGrantListResultSchema,
  OAuth2PermissionGrantSchema,
  PasswordCredentialListResultSchema,
  PasswordCredentialSchema,
  PasswordProfileSchema,
  ServicePrincipalListResultSchema,
  ServicePrincipalObjectResultSchema,
  ServicePrincipalSchema,
  ServicePrincipalUpdateParametersSchema,
  UserGetMemberGroupsResultSchema,
  UserListResultSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getTenantIDApplications: t.procedure
    .input(type({ '$filter?': 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(ApplicationListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplications: t.procedure
    .input(
      type({
        'api-version': 'string',
        tenantID: 'string',
        displayName: type('string').describe('The display name of the application.'),
        'identifierUris?': type('string[]').describe('A collection of URIs for the application.'),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectId: t.procedure
    .input(type({ applicationObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectId: t.procedure
    .input(type({ applicationObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectId: t.procedure
    .input(
      type({
        applicationObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        'displayName?': type('string').describe('The display name of the application.'),
        'identifierUris?': type('string[]').describe('A collection of URIs for the application.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDApplicationsApplicationObjectIdLinksOwners: t.procedure
    .input(
      type({
        applicationObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        url: type('string').describe(
          'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      type({
        applicationObjectId: 'string',
        ownerObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(type({ applicationObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(KeyCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdKeyCredentials: t.procedure
    .input(
      type({
        applicationObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        value: type(KeyCredentialSchema).array().describe('A collection of KeyCredentials.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdOwners: t.procedure
    .input(type({ applicationObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(type({ applicationObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(PasswordCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDApplicationsApplicationObjectIdPasswordCredentials: t.procedure
    .input(
      type({
        applicationObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        value: type(PasswordCredentialSchema)
          .array()
          .describe('A collection of PasswordCredentials.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDeletedApplications: t.procedure
    .input(type({ '$filter?': 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(ApplicationListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDDeletedApplicationsApplicationObjectId: t.procedure
    .input(type({ applicationObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDDeletedApplicationsObjectIdRestore: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomains: t.procedure
    .input(type({ '$filter?': 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(DomainListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDDomainsDomainName: t.procedure
    .input(type({ domainName: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGetObjectsByObjectIds: t.procedure
    .input(
      type({
        'api-version': 'string',
        tenantID: 'string',
        'includeDirectoryObjectReferences?': type('boolean').describe(
          'If true, also searches for object IDs in the partner tenant.',
        ),
        'objectIds?': type('string[]').describe('The requested object IDs.'),
        'types?': type('string[]').describe('The requested object types.'),
      }),
    )
    .output(DirectoryObjectListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroups: t.procedure
    .input(type({ '$filter?': 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(GroupListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroups: t.procedure
    .input(
      type({
        'api-version': 'string',
        tenantID: 'string',
        displayName: type('string').describe('Group display name'),
        mailEnabled: type('false').describe(
          'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
        ),
        mailNickname: type('string').describe('Mail nickname'),
        securityEnabled: type('true').describe(
          'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
        ),
      }),
    )
    .output(ADGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsGroupObjectIdLinksMembers: t.procedure
    .input(
      type({
        groupObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        url: type('string').describe(
          'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId: t.procedure
    .input(
      type({
        groupObjectId: 'string',
        memberObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectId: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(ADGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectId: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdLinksOwners: t.procedure
    .input(
      type({
        objectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        url: type('string').describe(
          'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        ownerObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDGroupsObjectIdGetMemberGroups: t.procedure
    .input(
      type({
        objectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        securityEnabledOnly: type('boolean').describe(
          'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
        ),
      }),
    )
    .output(GroupGetMemberGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdMembers: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDGroupsObjectIdOwners: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDIsMemberOf: t.procedure
    .input(
      type({
        'api-version': 'string',
        tenantID: 'string',
        groupId: type('string').describe('The object ID of the group to check.'),
        memberId: type('string').describe(
          'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
        ),
      }),
    )
    .output(CheckGroupMembershipResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMe: t.procedure
    .input(type({ 'api-version': 'string', tenantID: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDMeOwnedObjects: t.procedure
    .input(type({ 'api-version': 'string', tenantID: 'string' }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDOauth2PermissionGrants: t.procedure
    .input(type({ '$filter?': 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(OAuth2PermissionGrantListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDOauth2PermissionGrants: t.procedure
    .input(
      type({
        'api-version': 'string',
        tenantID: 'string',
        'clientId?': type('string').describe(
          "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
        ),
        'consentType?': type("'AllPrincipals' | 'Principal'").describe(
          'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
        ),
        'expiryTime?': type('string').describe('Expiry time for TTL'),
        'objectId?': type('string').describe('The id of the permission grant'),
        'odata.type?': type('string').describe('Microsoft.DirectoryServices.OAuth2PermissionGrant'),
        'principalId?': type('string').describe(
          'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
        ),
        'resourceId?': type('string').describe('Object Id of the resource you want to grant'),
        'scope?': type('string').describe(
          'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
        ),
        'startTime?': type('string').describe('Start time for TTL'),
      }),
    )
    .output(OAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDOauth2PermissionGrantsObjectId: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipals: t.procedure
    .input(type({ '$filter?': 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(ServicePrincipalListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipals: t.procedure
    .input(
      type({
        'api-version': 'string',
        tenantID: 'string',
        appId: type('string').describe('The application ID.'),
      }),
    )
    .output(ServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectId: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(ServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectId: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        body: ServicePrincipalUpdateParametersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDServicePrincipalsObjectIdLinksOwners: t.procedure
    .input(
      type({
        objectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        url: type('string').describe(
          'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        ownerObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignedTo: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(AppRoleAssignmentListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdAppRoleAssignments: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(AppRoleAssignmentListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(KeyCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdKeyCredentials: t.procedure
    .input(
      type({
        objectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        value: type(KeyCredentialSchema).array().describe('A collection of KeyCredentials.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdOwners: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(DirectoryObjectListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(type({ objectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(PasswordCredentialListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDServicePrincipalsObjectIdPasswordCredentials: t.procedure
    .input(
      type({
        objectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        value: type(PasswordCredentialSchema)
          .array()
          .describe('A collection of PasswordCredentials.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDServicePrincipalsByAppIdApplicationIDObjectId: t.procedure
    .input(type({ 'api-version': 'string', tenantID: 'string', applicationID: 'string' }))
    .output(ServicePrincipalObjectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsers: t.procedure
    .input(
      type({
        '$filter?': 'string',
        '$expand?': 'string',
        '$top?': 'number.integer >= 1 & number.integer <= 999',
        'api-version': 'string',
        tenantID: 'string',
      }),
    )
    .output(UserListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsers: t.procedure
    .input(
      type({
        'api-version': 'string',
        tenantID: 'string',
        accountEnabled: type('boolean').describe('Whether the account is enabled.'),
        displayName: type('string').describe('The display name of the user.'),
        'mail?': type('string').describe('The primary email address of the user.'),
        mailNickname: type('string').describe('The mail alias for the user.'),
        passwordProfile: PasswordProfileSchema,
        userPrincipalName: type('string').describe(
          'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantIDUsersObjectIdGetMemberGroups: t.procedure
    .input(
      type({
        objectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        securityEnabledOnly: type('boolean').describe(
          'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
        ),
      }),
    )
    .output(UserGetMemberGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantIDUsersUpnOrObjectId: t.procedure
    .input(type({ upnOrObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantIDUsersUpnOrObjectId: t.procedure
    .input(type({ upnOrObjectId: 'string', 'api-version': 'string', tenantID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantIDUsersUpnOrObjectId: t.procedure
    .input(
      type({
        upnOrObjectId: 'string',
        'api-version': 'string',
        tenantID: 'string',
        'accountEnabled?': type('boolean').describe('Whether the account is enabled.'),
        'displayName?': type('string').describe('The display name of the user.'),
        'mail?': type('string').describe('The primary email address of the user.'),
        'mailNickname?': type('string').describe('The mail alias for the user.'),
        'passwordProfile?': PasswordProfileSchema,
        'userPrincipalName?': type('string').describe(
          'The user principal name (someuser@contoso.com). It must contain one of the verified domains for the tenant.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
