import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DirectoryObjectSchema = type({
  'deletionTimestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time at which the directory object was deleted.'),
  'objectId?': type('string').describe('The object ID.'),
  objectType: type('string').describe('The object type.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['deletionTimestamp', 'objectId', 'objectType'].includes(key) || type({}).allows(value),
    ),
  )
  .describe('Represents an Azure Active Directory object.')
  .configure({ ref: 'DirectoryObject' })

export type DirectoryObject = typeof DirectoryObjectSchema.infer

export const ADGroupSchema = DirectoryObjectSchema.describe(
  'Active Directory group information.',
).configure({ ref: 'ADGroup' })

export type ADGroup = typeof ADGroupSchema.infer

export const AddOwnerParametersSchema = type({
  url: type('string').describe(
    'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(([key, value]) => ['url'].includes(key) || type({}).allows(value)),
  )
  .describe('Request parameters for adding a owner to an application.')
  .configure({ ref: 'AddOwnerParameters' })

export type AddOwnerParameters = typeof AddOwnerParametersSchema.infer

export const AppRoleSchema = type({
  'allowedMemberTypes?': type('string[]').describe(
    "Specifies whether this app role definition can be assigned to users and groups by setting to 'User', or to other applications (that are accessing this application in daemon service scenarios) by setting to 'Application', or to both. ",
  ),
  'description?': type('string').describe(
    'Permission help text that appears in the admin app assignment and consent experiences.',
  ),
  'displayName?': type('string').describe(
    'Display name for the permission that appears in the admin consent and app assignment experiences.',
  ),
  'id?': type('string').describe('Unique role identifier inside the appRoles collection.'),
  'isEnabled?': type('boolean').describe(
    'When creating or updating a role definition, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed.',
  ),
  'value?': type('string').describe(
    'Specifies the value of the roles claim that the application should expect in the authentication and access tokens.',
  ),
}).configure({ ref: 'AppRole' })

export type AppRole = typeof AppRoleSchema.infer

export const AppRoleAssignmentSchema = DirectoryObjectSchema.describe(
  'AppRoleAssignment information.',
).configure({ ref: 'AppRoleAssignment' })

export type AppRoleAssignment = typeof AppRoleAssignmentSchema.infer

export const AppRoleAssignmentListResultSchema = type({
  'odata.nextLink?': type('string').describe('The URL to get the next set of results.'),
  'value?': type(AppRoleAssignmentSchema).array().describe('A collection of AppRoleAssignment.'),
})
  .describe('AppRoleAssignment list operation result.')
  .configure({ ref: 'AppRoleAssignmentListResult' })

export type AppRoleAssignmentListResult = typeof AppRoleAssignmentListResultSchema.infer

export const GroupMembershipClaimsSchema = type("'None' | 'SecurityGroup' | 'All'")
  .describe(
    'Configures the groups claim issued in a user or OAuth 2.0 access token that the app expects.',
  )
  .configure({ ref: 'GroupMembershipClaims' })

export type GroupMembershipClaims = typeof GroupMembershipClaimsSchema.infer

export const InformationalUrlSchema = type({
  'marketing?': type('string').describe('The marketing URI'),
  'privacy?': type('string').describe('The privacy policy URI'),
  'support?': type('string').describe('The support URI'),
  'termsOfService?': type('string').describe('The terms of service URI'),
})
  .describe(
    'Represents a group of URIs that provide terms of service, marketing, support and privacy policy information about an application. The default value for each string is null.',
  )
  .configure({ ref: 'InformationalUrl' })

export type InformationalUrl = typeof InformationalUrlSchema.infer

export const KeyCredentialSchema = type({
  'customKeyIdentifier?': type('string').describe('Custom Key Identifier'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date.'),
  'keyId?': type('string').describe('Key ID.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date.'),
  'type?': type('string').describe(
    "Type. Acceptable values are 'AsymmetricX509Cert' and 'Symmetric'.",
  ),
  'usage?': type('string').describe("Usage. Acceptable values are 'Verify' and 'Sign'."),
  'value?': type('string').describe('Key value.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['customKeyIdentifier', 'endDate', 'keyId', 'startDate', 'type', 'usage', 'value'].includes(
          key,
        ) || type({}).allows(value),
    ),
  )
  .describe('Active Directory Key Credential information.')
  .configure({ ref: 'KeyCredential' })

export type KeyCredential = typeof KeyCredentialSchema.infer

export const OAuth2PermissionSchema = type({
  'adminConsentDescription?': type('string').describe(
    'Permission help text that appears in the admin consent and app assignment experiences.',
  ),
  'adminConsentDisplayName?': type('string').describe(
    'Display name for the permission that appears in the admin consent and app assignment experiences.',
  ),
  'id?': type('string').describe(
    'Unique scope permission identifier inside the oauth2Permissions collection.',
  ),
  'isEnabled?': type('boolean').describe(
    'When creating or updating a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. ',
  ),
  'type?': type('string').describe(
    'Specifies whether this scope permission can be consented to by an end user, or whether it is a tenant-wide permission that must be consented to by a Company Administrator. Possible values are "User" or "Admin".',
  ),
  'userConsentDescription?': type('string').describe(
    'Permission help text that appears in the end user consent experience.',
  ),
  'userConsentDisplayName?': type('string').describe(
    'Display name for the permission that appears in the end user consent experience.',
  ),
  'value?': type('string').describe(
    'The value of the scope claim that the resource application should expect in the OAuth 2.0 access token.',
  ),
})
  .describe(
    'Represents an OAuth 2.0 delegated permission scope. The specified OAuth 2.0 delegated permission scopes may be requested by client applications (through the requiredResourceAccess collection on the Application object) when calling a resource application. The oauth2Permissions property of the ServicePrincipal entity and of the Application entity is a collection of OAuth2Permission.',
  )
  .configure({ ref: 'OAuth2Permission' })

export type OAuth2Permission = typeof OAuth2PermissionSchema.infer

export const OptionalClaimSchema = type({
  'additionalProperties?': type({}),
  'essential?': type('boolean').describe('Is this a required claim.'),
  'name?': type('string').describe('Claim name.'),
  'source?': type('string').describe('Claim source.'),
})
  .describe('Specifying the claims to be included in a token.')
  .configure({ ref: 'OptionalClaim' })

export type OptionalClaim = typeof OptionalClaimSchema.infer

export const OptionalClaimsSchema = type({
  'accessToken?': type(OptionalClaimSchema)
    .array()
    .describe('Optional claims requested to be included in the access token.'),
  'idToken?': type(OptionalClaimSchema)
    .array()
    .describe('Optional claims requested to be included in the id token.'),
  'samlToken?': type(OptionalClaimSchema)
    .array()
    .describe('Optional claims requested to be included in the saml token.'),
})
  .describe('Specifying the claims to be included in the token.')
  .configure({ ref: 'OptionalClaims' })

export type OptionalClaims = typeof OptionalClaimsSchema.infer

export const PasswordCredentialSchema = type({
  'customKeyIdentifier?': type('string').describe('Custom Key Identifier'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date.'),
  'keyId?': type('string').describe('Key ID.'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date.'),
  'value?': type('string').describe('Key value.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['customKeyIdentifier', 'endDate', 'keyId', 'startDate', 'value'].includes(key) ||
        type({}).allows(value),
    ),
  )
  .describe('Active Directory Password Credential information.')
  .configure({ ref: 'PasswordCredential' })

export type PasswordCredential = typeof PasswordCredentialSchema.infer

export const PreAuthorizedApplicationExtensionSchema = type({
  'conditions?': type('string[]').describe("The extension's conditions."),
})
  .describe(
    'Representation of an app PreAuthorizedApplicationExtension required by a pre authorized client app.',
  )
  .configure({ ref: 'PreAuthorizedApplicationExtension' })

export type PreAuthorizedApplicationExtension = typeof PreAuthorizedApplicationExtensionSchema.infer

export const PreAuthorizedApplicationPermissionSchema = type({
  'accessGrants?': type('string[]').describe('The list of permissions.'),
  'directAccessGrant?': type('boolean').describe(
    'Indicates whether the permission set is DirectAccess or impersonation.',
  ),
})
  .describe('Contains information about the pre-authorized permissions.')
  .configure({ ref: 'PreAuthorizedApplicationPermission' })

export type PreAuthorizedApplicationPermission =
  typeof PreAuthorizedApplicationPermissionSchema.infer

export const PreAuthorizedApplicationSchema = type({
  'appId?': type('string').describe('Represents the application id.'),
  'extensions?': type(PreAuthorizedApplicationExtensionSchema)
    .array()
    .describe('Collection of extensions from the resource application.'),
  'permissions?': type(PreAuthorizedApplicationPermissionSchema)
    .array()
    .describe('Collection of required app permissions/entitlements from the resource application.'),
})
  .describe('Contains information about pre authorized client application.')
  .configure({ ref: 'PreAuthorizedApplication' })

export type PreAuthorizedApplication = typeof PreAuthorizedApplicationSchema.infer

export const ResourceAccessSchema = type({
  id: type('string').describe(
    'The unique identifier for one of the OAuth2Permission or AppRole instances that the resource application exposes.',
  ),
  'type?': type('string').describe(
    'Specifies whether the id property references an OAuth2Permission or an AppRole. Possible values are "scope" or "role".',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['id', 'type'].includes(key) || type({}).allows(value),
    ),
  )
  .describe(
    'Specifies an OAuth 2.0 permission scope or an app role that an application requires. The resourceAccess property of the RequiredResourceAccess type is a collection of ResourceAccess.',
  )
  .configure({ ref: 'ResourceAccess' })

export type ResourceAccess = typeof ResourceAccessSchema.infer

export const RequiredResourceAccessSchema = type({
  resourceAccess: type(ResourceAccessSchema)
    .array()
    .describe(
      'The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource.',
    ),
  'resourceAppId?': type('string').describe(
    'The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['resourceAccess', 'resourceAppId'].includes(key) || type({}).allows(value),
    ),
  )
  .describe(
    'Specifies the set of OAuth 2.0 permission scopes and app roles under the specified resource that an application requires access to. The specified OAuth 2.0 permission scopes may be requested by client applications (through the requiredResourceAccess collection) when calling a resource application. The requiredResourceAccess property of the Application entity is a collection of RequiredResourceAccess.',
  )
  .configure({ ref: 'RequiredResourceAccess' })

export type RequiredResourceAccess = typeof RequiredResourceAccessSchema.infer

export const ApplicationSchema = DirectoryObjectSchema.describe(
  'Active Directory application information.',
).configure({ ref: 'Application' })

export type Application = typeof ApplicationSchema.infer

export const ApplicationBaseSchema = type({
  'allowGuestsSignIn?': type('boolean').describe(
    'A property on the application to indicate if the application accepts other IDPs or not or partially accepts.',
  ),
  'allowPassthroughUsers?': type('boolean').describe(
    'Indicates that the application supports pass through users who have no presence in the resource tenant.',
  ),
  'appLogoUrl?': type('string').describe('The url for the application logo image stored in a CDN.'),
  'appPermissions?': type('string[]').describe('The application permissions.'),
  'appRoles?': type(AppRoleSchema)
    .array()
    .describe(
      'The collection of application roles that an application may declare. These roles can be assigned to users, groups or service principals.',
    ),
  'availableToOtherTenants?': type('boolean').describe(
    'Whether the application is available to other tenants.',
  ),
  'errorUrl?': type('string').describe(
    'A URL provided by the author of the application to report errors when using the application.',
  ),
  'groupMembershipClaims?': GroupMembershipClaimsSchema,
  'homepage?': type('string').describe('The home page of the application.'),
  'informationalUrls?': InformationalUrlSchema,
  'isDeviceOnlyAuthSupported?': type('boolean').describe(
    'Specifies whether this application supports device authentication without a user. The default is false.',
  ),
  'keyCredentials?': type(KeyCredentialSchema)
    .array()
    .describe('A collection of KeyCredential objects.'),
  'knownClientApplications?': type('string[]').describe(
    'Client applications that are tied to this resource application. Consent to any of the known client applications will result in implicit consent to the resource application through a combined consent dialog (showing the OAuth permission scopes required by the client and the resource).',
  ),
  'logoutUrl?': type('string').describe('the url of the logout page'),
  'oauth2AllowImplicitFlow?': type('boolean').describe(
    'Whether to allow implicit grant flow for OAuth2',
  ),
  'oauth2AllowUrlPathMatching?': type('boolean').describe(
    'Specifies whether during a token Request Azure AD will allow path matching of the redirect URI against the applications collection of replyURLs. The default is false.',
  ),
  'oauth2Permissions?': type(OAuth2PermissionSchema)
    .array()
    .describe(
      'The collection of OAuth 2.0 permission scopes that the web API (resource) application exposes to client applications. These permission scopes may be granted to client applications during consent.',
    ),
  'oauth2RequirePostResponse?': type('boolean').describe(
    'Specifies whether, as part of OAuth 2.0 token requests, Azure AD will allow POST requests, as opposed to GET requests. The default is false, which specifies that only GET requests will be allowed.',
  ),
  'optionalClaims?': OptionalClaimsSchema,
  'orgRestrictions?': type('string[]').describe('A list of tenants allowed to access application.'),
  'passwordCredentials?': type(PasswordCredentialSchema)
    .array()
    .describe('A collection of PasswordCredential objects'),
  'preAuthorizedApplications?': type(PreAuthorizedApplicationSchema)
    .array()
    .describe('list of pre-authorized applications.'),
  'publicClient?': type('boolean').describe(
    'Specifies whether this application is a public client (such as an installed application running on a mobile device). Default is false.',
  ),
  'publisherDomain?': type('string').describe(
    'Reliable domain which can be used to identify an application.',
  ),
  'replyUrls?': type('string[]').describe('A collection of reply URLs for the application.'),
  'requiredResourceAccess?': type(RequiredResourceAccessSchema)
    .array()
    .describe(
      'Specifies resources that this application requires access to and the set of OAuth permission scopes and application roles that it needs under each of those resources. This pre-configuration of required resource access drives the consent experience.',
    ),
  'samlMetadataUrl?': type('string').describe('The URL to the SAML metadata for the application.'),
  'signInAudience?': type('string').describe(
    'Audience for signing in to the application (AzureADMyOrganization, AzureADAllOrganizations, AzureADAndMicrosoftAccounts).',
  ),
  'wwwHomepage?': type('string').describe('The primary Web page.'),
})
  .describe('Active Directive Application common properties shared among GET, POST and PATCH')
  .configure({ ref: 'ApplicationBase' })

export type ApplicationBase = typeof ApplicationBaseSchema.infer

export const ApplicationCreateParametersSchema = ApplicationBaseSchema.describe(
  'Request parameters for creating a new application.',
).configure({ ref: 'ApplicationCreateParameters' })

export type ApplicationCreateParameters = typeof ApplicationCreateParametersSchema.infer

export const ApplicationListResultSchema = type({
  'odata.nextLink?': type('string').describe('The URL to get the next set of results.'),
  'value?': type(ApplicationSchema).array().describe('A collection of applications.'),
})
  .describe('Application list operation result.')
  .configure({ ref: 'ApplicationListResult' })

export type ApplicationListResult = typeof ApplicationListResultSchema.infer

export const ApplicationUpdateParametersSchema = ApplicationBaseSchema.describe(
  'Request parameters for updating a new application.',
).configure({ ref: 'ApplicationUpdateParameters' })

export type ApplicationUpdateParameters = typeof ApplicationUpdateParametersSchema.infer

export const CheckGroupMembershipParametersSchema = type({
  groupId: type('string').describe('The object ID of the group to check.'),
  memberId: type('string').describe(
    'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['groupId', 'memberId'].includes(key) || type({}).allows(value),
    ),
  )
  .describe('Request parameters for IsMemberOf API call.')
  .configure({ ref: 'CheckGroupMembershipParameters' })

export type CheckGroupMembershipParameters = typeof CheckGroupMembershipParametersSchema.infer

export const CheckGroupMembershipResultSchema = type({
  'value?': type('boolean').describe(
    'True if the specified user, group, contact, or service principal has either direct or transitive membership in the specified group; otherwise, false.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(([key, value]) => ['value'].includes(key) || type({}).allows(value)),
  )
  .describe('Server response for IsMemberOf API call')
  .configure({ ref: 'CheckGroupMembershipResult' })

export type CheckGroupMembershipResult = typeof CheckGroupMembershipResultSchema.infer

export const DirectoryObjectListResultSchema = type({
  'odata.nextLink?': type('string').describe('The URL to get the next set of results.'),
  'value?': type(DirectoryObjectSchema).array().describe('A collection of DirectoryObject.'),
})
  .describe('DirectoryObject list operation result.')
  .configure({ ref: 'DirectoryObjectListResult' })

export type DirectoryObjectListResult = typeof DirectoryObjectListResultSchema.infer

export const DomainSchema = type({
  'authenticationType?': type('string').describe('the type of the authentication into the domain.'),
  'isDefault?': type('boolean').describe('if this is the default domain in the tenant.'),
  'isVerified?': type('boolean').describe("if this domain's ownership is verified."),
  name: type('string').describe('the domain name.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['authenticationType', 'isDefault', 'isVerified', 'name'].includes(key) ||
        type({}).allows(value),
    ),
  )
  .describe('Active Directory Domain information.')
  .configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const DomainListResultSchema = type({
  'value?': type(DomainSchema).array().describe('the list of domains.'),
})
  .describe('Server response for Get tenant domains API call.')
  .configure({ ref: 'DomainListResult' })

export type DomainListResult = typeof DomainListResultSchema.infer

export const ErrorMessageSchema = type({
  'value?': type('string').describe('Error message value.'),
})
  .describe('Active Directory error message.')
  .configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const GetObjectsParametersSchema = type({
  'includeDirectoryObjectReferences?': type('boolean').describe(
    'If true, also searches for object IDs in the partner tenant.',
  ),
  'objectIds?': type('string[]').describe('The requested object IDs.'),
  'types?': type('string[]').describe('The requested object types.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['includeDirectoryObjectReferences', 'objectIds', 'types'].includes(key) ||
        type({}).allows(value),
    ),
  )
  .describe('Request parameters for the GetObjectsByObjectIds API.')
  .configure({ ref: 'GetObjectsParameters' })

export type GetObjectsParameters = typeof GetObjectsParametersSchema.infer

export const OdataErrorSchema = type({
  'code?': type('string').describe('Error code.'),
  'message?': ErrorMessageSchema,
})
  .describe('Active Directory OData error information.')
  .configure({ ref: 'OdataError' })

export type OdataError = typeof OdataErrorSchema.infer

export const GraphErrorSchema = type({ 'odata.error?': OdataErrorSchema })
  .describe('Active Directory error information.')
  .configure({ ref: 'GraphError' })

export type GraphError = typeof GraphErrorSchema.infer

export const GroupAddMemberParametersSchema = type({
  url: type('string').describe(
    'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(([key, value]) => ['url'].includes(key) || type({}).allows(value)),
  )
  .describe('Request parameters for adding a member to a group.')
  .configure({ ref: 'GroupAddMemberParameters' })

export type GroupAddMemberParameters = typeof GroupAddMemberParametersSchema.infer

export const GroupCreateParametersSchema = type({
  displayName: type('string').describe('Group display name'),
  mailEnabled: type('false').describe(
    'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
  ),
  mailNickname: type('string').describe('Mail nickname'),
  securityEnabled: type('true').describe(
    'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['displayName', 'mailEnabled', 'mailNickname', 'securityEnabled'].includes(key) ||
        type({}).allows(value),
    ),
  )
  .describe('Request parameters for creating a new group.')
  .configure({ ref: 'GroupCreateParameters' })

export type GroupCreateParameters = typeof GroupCreateParametersSchema.infer

export const GroupGetMemberGroupsParametersSchema = type({
  securityEnabledOnly: type('boolean').describe(
    'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['securityEnabledOnly'].includes(key) || type({}).allows(value),
    ),
  )
  .describe('Request parameters for GetMemberGroups API call.')
  .configure({ ref: 'GroupGetMemberGroupsParameters' })

export type GroupGetMemberGroupsParameters = typeof GroupGetMemberGroupsParametersSchema.infer

export const GroupGetMemberGroupsResultSchema = type({
  'value?': type('string[]').describe('A collection of group IDs of which the group is a member.'),
})
  .describe('Server response for GetMemberGroups API call.')
  .configure({ ref: 'GroupGetMemberGroupsResult' })

export type GroupGetMemberGroupsResult = typeof GroupGetMemberGroupsResultSchema.infer

export const GroupListResultSchema = type({
  'odata.nextLink?': type('string').describe('The URL to get the next set of results.'),
  'value?': type(ADGroupSchema).array().describe('A collection of Active Directory groups.'),
})
  .describe('Server response for Get tenant groups API call')
  .configure({ ref: 'GroupListResult' })

export type GroupListResult = typeof GroupListResultSchema.infer

export const KeyCredentialListResultSchema = type({
  'value?': type(KeyCredentialSchema).array().describe('A collection of KeyCredentials.'),
})
  .describe('KeyCredential list operation result.')
  .configure({ ref: 'KeyCredentialListResult' })

export type KeyCredentialListResult = typeof KeyCredentialListResultSchema.infer

export const KeyCredentialsUpdateParametersSchema = type({
  value: type(KeyCredentialSchema).array().describe('A collection of KeyCredentials.'),
})
  .describe('Request parameters for a KeyCredentials update operation')
  .configure({ ref: 'KeyCredentialsUpdateParameters' })

export type KeyCredentialsUpdateParameters = typeof KeyCredentialsUpdateParametersSchema.infer

export const OAuth2PermissionGrantSchema = type({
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
}).configure({ ref: 'OAuth2PermissionGrant' })

export type OAuth2PermissionGrant = typeof OAuth2PermissionGrantSchema.infer

export const OAuth2PermissionGrantListResultSchema = type({
  'odata.nextLink?': type('string').describe('the URL to get the next set of results.'),
  'value?': type(OAuth2PermissionGrantSchema)
    .array()
    .describe('the list of oauth2 permissions grants'),
})
  .describe('Server response for get oauth2 permissions grants')
  .configure({ ref: 'OAuth2PermissionGrantListResult' })

export type OAuth2PermissionGrantListResult = typeof OAuth2PermissionGrantListResultSchema.infer

export const PasswordCredentialListResultSchema = type({
  'value?': type(PasswordCredentialSchema).array().describe('A collection of PasswordCredentials.'),
})
  .describe('PasswordCredential list operation result.')
  .configure({ ref: 'PasswordCredentialListResult' })

export type PasswordCredentialListResult = typeof PasswordCredentialListResultSchema.infer

export const PasswordCredentialsUpdateParametersSchema = type({
  value: type(PasswordCredentialSchema).array().describe('A collection of PasswordCredentials.'),
})
  .describe('Request parameters for a PasswordCredentials update operation.')
  .configure({ ref: 'PasswordCredentialsUpdateParameters' })

export type PasswordCredentialsUpdateParameters =
  typeof PasswordCredentialsUpdateParametersSchema.infer

export const PasswordProfileSchema = type({
  'forceChangePasswordNextLogin?': type('boolean').describe(
    'Whether to force a password change on next login.',
  ),
  password: type('string').describe('Password'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['forceChangePasswordNextLogin', 'password'].includes(key) || type({}).allows(value),
    ),
  )
  .describe('The password profile associated with a user.')
  .configure({ ref: 'PasswordProfile' })

export type PasswordProfile = typeof PasswordProfileSchema.infer

export const ServicePrincipalSchema = DirectoryObjectSchema.describe(
  'Active Directory service principal information.',
).configure({ ref: 'ServicePrincipal' })

export type ServicePrincipal = typeof ServicePrincipalSchema.infer

export const ServicePrincipalBaseSchema = type({
  'accountEnabled?': type('boolean').describe(
    'whether or not the service principal account is enabled',
  ),
  'appRoleAssignmentRequired?': type('boolean').describe(
    'Specifies whether an AppRoleAssignment to a user or group is required before Azure AD will issue a user or access token to the application.',
  ),
  'keyCredentials?': type(KeyCredentialSchema)
    .array()
    .describe('The collection of key credentials associated with the service principal.'),
  'passwordCredentials?': type(PasswordCredentialSchema)
    .array()
    .describe('The collection of password credentials associated with the service principal.'),
  'servicePrincipalType?': type('string').describe('the type of the service principal'),
  'tags?': type('string[]').describe(
    'Optional list of tags that you can apply to your service principals. Not nullable.',
  ),
})
  .describe('Active Directory service principal common properties shared among GET, POST and PATCH')
  .configure({ ref: 'ServicePrincipalBase' })

export type ServicePrincipalBase = typeof ServicePrincipalBaseSchema.infer

export const ServicePrincipalCreateParametersSchema = ServicePrincipalBaseSchema.describe(
  'Request parameters for creating a new service principal.',
).configure({ ref: 'ServicePrincipalCreateParameters' })

export type ServicePrincipalCreateParameters = typeof ServicePrincipalCreateParametersSchema.infer

export const ServicePrincipalListResultSchema = type({
  'odata.nextLink?': type('string').describe('the URL to get the next set of results.'),
  'value?': type(ServicePrincipalSchema).array().describe('the list of service principals.'),
})
  .describe('Server response for get tenant service principals API call.')
  .configure({ ref: 'ServicePrincipalListResult' })

export type ServicePrincipalListResult = typeof ServicePrincipalListResultSchema.infer

export const ServicePrincipalObjectResultSchema = type({
  'odata.metadata?': type('string').describe('The URL representing edm equivalent.'),
  'value?': type('string').describe(
    'The Object ID of the service principal with the specified application ID.',
  ),
})
  .describe('Service Principal Object Result.')
  .configure({ ref: 'ServicePrincipalObjectResult' })

export type ServicePrincipalObjectResult = typeof ServicePrincipalObjectResultSchema.infer

export const ServicePrincipalUpdateParametersSchema = ServicePrincipalBaseSchema.describe(
  'Request parameters for update an existing service principal.',
).configure({ ref: 'ServicePrincipalUpdateParameters' })

export type ServicePrincipalUpdateParameters = typeof ServicePrincipalUpdateParametersSchema.infer

export const SignInNameSchema = type({
  'type?': type('string').describe(
    "A string value that can be used to classify user sign-in types in your directory, such as 'emailAddress' or 'userName'.",
  ),
  'value?': type('string').describe(
    "The sign-in used by the local account. Must be unique across the company/tenant. For example, 'johnc@example.com'.",
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['type', 'value'].includes(key) || type({}).allows(value),
    ),
  )
  .describe(
    'Contains information about a sign-in name of a local account user in an Azure Active Directory B2C tenant.',
  )
  .configure({ ref: 'SignInName' })

export type SignInName = typeof SignInNameSchema.infer

export const UserSchema = DirectoryObjectSchema.describe(
  'Active Directory user information.',
).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserBaseSchema = type({
  'givenName?': type('string').describe('The given name for the user.'),
  'immutableId?': type('string').describe(
    "This must be specified if you are using a federated domain for the user's userPrincipalName (UPN) property when creating a new user account. It is used to associate an on-premises Active Directory user account with their Azure AD user object.",
  ),
  'surname?': type('string').describe("The user's surname (family name or last name)."),
  'usageLocation?': type('string').describe(
    'A two letter country code (ISO standard 3166). Required for users that will be assigned licenses due to legal requirement to check for availability of services in countries. Examples include: "US", "JP", and "GB".',
  ),
  'userType?': type("'Member' | 'Guest'").describe(
    "A string value that can be used to classify user types in your directory, such as 'Member' and 'Guest'.",
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['givenName', 'immutableId', 'surname', 'usageLocation', 'userType'].includes(key) ||
        type({}).allows(value),
    ),
  )
  .configure({ ref: 'UserBase' })

export type UserBase = typeof UserBaseSchema.infer

export const UserCreateParametersSchema = UserBaseSchema.describe(
  'Request parameters for creating a new work or school account user.',
).configure({ ref: 'UserCreateParameters' })

export type UserCreateParameters = typeof UserCreateParametersSchema.infer

export const UserGetMemberGroupsParametersSchema = type({
  securityEnabledOnly: type('boolean').describe(
    'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['securityEnabledOnly'].includes(key) || type({}).allows(value),
    ),
  )
  .describe('Request parameters for GetMemberGroups API call.')
  .configure({ ref: 'UserGetMemberGroupsParameters' })

export type UserGetMemberGroupsParameters = typeof UserGetMemberGroupsParametersSchema.infer

export const UserGetMemberGroupsResultSchema = type({
  'value?': type('string[]').describe('A collection of group IDs of which the user is a member.'),
})
  .describe('Server response for GetMemberGroups API call.')
  .configure({ ref: 'UserGetMemberGroupsResult' })

export type UserGetMemberGroupsResult = typeof UserGetMemberGroupsResultSchema.infer

export const UserListResultSchema = type({
  'odata.nextLink?': type('string').describe('The URL to get the next set of results.'),
  'value?': type(UserSchema).array().describe('the list of users.'),
})
  .describe('Server response for Get tenant users API call.')
  .configure({ ref: 'UserListResult' })

export type UserListResult = typeof UserListResultSchema.infer

export const UserUpdateParametersSchema = UserBaseSchema.describe(
  'Request parameters for updating an existing work or school account user.',
).configure({ ref: 'UserUpdateParameters' })

export type UserUpdateParameters = typeof UserUpdateParametersSchema.infer

export const ApiVersionParameterParamsSchema = resolver(type('string'))
export const TenantIDInPathParamsSchema = resolver(type('string'))
export const TopParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 999'),
)

export const AzureAuthSecurityScheme = {
  description: 'Azure Active Directory OAuth2 Flow',
  flows: {
    implicit: {
      authorizationUrl: 'https://login.microsoftonline.com/common/oauth2/authorize',
      scopes: { user_impersonation: 'impersonate your user account' },
    },
  },
  type: 'oauth2',
}

export const AddOwnerParametersRequestBody = {
  content: {
    'application/json': { schema: resolver(AddOwnerParametersSchema) },
    'text/json': { schema: resolver(AddOwnerParametersSchema) },
  },
  description:
    'The URL of the owner object, such as https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd.',
  required: true,
}
