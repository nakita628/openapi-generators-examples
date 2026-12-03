import { t } from 'elysia'

export const DirectoryObjectSchema = t.Object(
  {
    deletionTimestamp: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description: 'The time at which the directory object was deleted.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    objectId: t.ReadonlyOptional(t.String({ description: 'The object ID.', readOnly: true })),
    objectType: t.String({ description: 'The object type.' }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Represents an Azure Active Directory object.',
  },
)

export const ADGroupSchema = DirectoryObjectSchema

export const AddOwnerParametersSchema = t.Object(
  {
    url: t.String({
      description:
        'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
    }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Request parameters for adding a owner to an application.',
  },
)

export const AppRoleSchema = t.Object({
  allowedMemberTypes: t.Optional(
    t.Array(t.String(), {
      description:
        "Specifies whether this app role definition can be assigned to users and groups by setting to 'User', or to other applications (that are accessing this application in daemon service scenarios) by setting to 'Application', or to both. ",
    }),
  ),
  description: t.Optional(
    t.String({
      description:
        'Permission help text that appears in the admin app assignment and consent experiences.',
    }),
  ),
  displayName: t.Optional(
    t.String({
      description:
        'Display name for the permission that appears in the admin consent and app assignment experiences.',
    }),
  ),
  id: t.Optional(
    t.String({ description: 'Unique role identifier inside the appRoles collection.' }),
  ),
  isEnabled: t.Optional(
    t.Boolean({
      description:
        'When creating or updating a role definition, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed.',
    }),
  ),
  value: t.Optional(
    t.String({
      description:
        'Specifies the value of the roles claim that the application should expect in the authentication and access tokens.',
    }),
  ),
})

export const AppRoleAssignmentSchema = DirectoryObjectSchema

export const AppRoleAssignmentListResultSchema = t.Object(
  {
    'odata.nextLink': t.Optional(
      t.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: t.Optional(
      t.Array(AppRoleAssignmentSchema, { description: 'A collection of AppRoleAssignment.' }),
    ),
  },
  { description: 'AppRoleAssignment list operation result.' },
)

export const GroupMembershipClaimsSchema = t.UnionEnum(['None', 'SecurityGroup', 'All'], {
  description:
    'Configures the groups claim issued in a user or OAuth 2.0 access token that the app expects.',
  default: undefined,
})

export const InformationalUrlSchema = t.Object(
  {
    marketing: t.Optional(t.String({ description: 'The marketing URI' })),
    privacy: t.Optional(t.String({ description: 'The privacy policy URI' })),
    support: t.Optional(t.String({ description: 'The support URI' })),
    termsOfService: t.Optional(t.String({ description: 'The terms of service URI' })),
  },
  {
    description:
      'Represents a group of URIs that provide terms of service, marketing, support and privacy policy information about an application. The default value for each string is null.',
  },
)

export const KeyCredentialSchema = t.Object(
  {
    customKeyIdentifier: t.Optional(t.String({ description: 'Custom Key Identifier' })),
    endDate: t.Optional(t.Date({ description: 'End date.' })),
    keyId: t.Optional(t.String({ description: 'Key ID.' })),
    startDate: t.Optional(t.Date({ description: 'Start date.' })),
    type: t.Optional(
      t.String({
        description: "Type. Acceptable values are 'AsymmetricX509Cert' and 'Symmetric'.",
      }),
    ),
    usage: t.Optional(
      t.String({ description: "Usage. Acceptable values are 'Verify' and 'Sign'." }),
    ),
    value: t.Optional(t.String({ description: 'Key value.' })),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Active Directory Key Credential information.',
  },
)

export const OAuth2PermissionSchema = t.Object(
  {
    adminConsentDescription: t.Optional(
      t.String({
        description:
          'Permission help text that appears in the admin consent and app assignment experiences.',
      }),
    ),
    adminConsentDisplayName: t.Optional(
      t.String({
        description:
          'Display name for the permission that appears in the admin consent and app assignment experiences.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Unique scope permission identifier inside the oauth2Permissions collection.',
      }),
    ),
    isEnabled: t.Optional(
      t.Boolean({
        description:
          'When creating or updating a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. ',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Specifies whether this scope permission can be consented to by an end user, or whether it is a tenant-wide permission that must be consented to by a Company Administrator. Possible values are "User" or "Admin".',
      }),
    ),
    userConsentDescription: t.Optional(
      t.String({
        description: 'Permission help text that appears in the end user consent experience.',
      }),
    ),
    userConsentDisplayName: t.Optional(
      t.String({
        description:
          'Display name for the permission that appears in the end user consent experience.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the scope claim that the resource application should expect in the OAuth 2.0 access token.',
      }),
    ),
  },
  {
    description:
      'Represents an OAuth 2.0 delegated permission scope. The specified OAuth 2.0 delegated permission scopes may be requested by client applications (through the requiredResourceAccess collection on the Application object) when calling a resource application. The oauth2Permissions property of the ServicePrincipal entity and of the Application entity is a collection of OAuth2Permission.',
  },
)

export const OptionalClaimSchema = t.Object(
  {
    additionalProperties: t.Optional(t.Object({})),
    essential: t.Optional(t.Boolean({ description: 'Is this a required claim.' })),
    name: t.Optional(t.String({ description: 'Claim name.' })),
    source: t.Optional(t.String({ description: 'Claim source.' })),
  },
  { description: 'Specifying the claims to be included in a token.' },
)

export const OptionalClaimsSchema = t.Object(
  {
    accessToken: t.Optional(
      t.Array(OptionalClaimSchema, {
        description: 'Optional claims requested to be included in the access token.',
      }),
    ),
    idToken: t.Optional(
      t.Array(OptionalClaimSchema, {
        description: 'Optional claims requested to be included in the id token.',
      }),
    ),
    samlToken: t.Optional(
      t.Array(OptionalClaimSchema, {
        description: 'Optional claims requested to be included in the saml token.',
      }),
    ),
  },
  { description: 'Specifying the claims to be included in the token.' },
)

export const PasswordCredentialSchema = t.Object(
  {
    customKeyIdentifier: t.Optional(
      t.String({ format: 'byte', description: 'Custom Key Identifier' }),
    ),
    endDate: t.Optional(t.Date({ description: 'End date.' })),
    keyId: t.Optional(t.String({ description: 'Key ID.' })),
    startDate: t.Optional(t.Date({ description: 'Start date.' })),
    value: t.Optional(t.String({ description: 'Key value.' })),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Active Directory Password Credential information.',
  },
)

export const PreAuthorizedApplicationExtensionSchema = t.Object(
  { conditions: t.Optional(t.Array(t.String(), { description: "The extension's conditions." })) },
  {
    description:
      'Representation of an app PreAuthorizedApplicationExtension required by a pre authorized client app.',
  },
)

export const PreAuthorizedApplicationPermissionSchema = t.Object(
  {
    accessGrants: t.Optional(t.Array(t.String(), { description: 'The list of permissions.' })),
    directAccessGrant: t.Optional(
      t.Boolean({
        description: 'Indicates whether the permission set is DirectAccess or impersonation.',
      }),
    ),
  },
  { description: 'Contains information about the pre-authorized permissions.' },
)

export const PreAuthorizedApplicationSchema = t.Object(
  {
    appId: t.Optional(t.String({ description: 'Represents the application id.' })),
    extensions: t.Optional(
      t.Array(PreAuthorizedApplicationExtensionSchema, {
        description: 'Collection of extensions from the resource application.',
      }),
    ),
    permissions: t.Optional(
      t.Array(PreAuthorizedApplicationPermissionSchema, {
        description:
          'Collection of required app permissions/entitlements from the resource application.',
      }),
    ),
  },
  { description: 'Contains information about pre authorized client application.' },
)

export const ResourceAccessSchema = t.Object(
  {
    id: t.String({
      description:
        'The unique identifier for one of the OAuth2Permission or AppRole instances that the resource application exposes.',
    }),
    type: t.Optional(
      t.String({
        description:
          'Specifies whether the id property references an OAuth2Permission or an AppRole. Possible values are "scope" or "role".',
      }),
    ),
  },
  {
    additionalProperties: t.Object({}),
    description:
      'Specifies an OAuth 2.0 permission scope or an app role that an application requires. The resourceAccess property of the RequiredResourceAccess type is a collection of ResourceAccess.',
  },
)

export const RequiredResourceAccessSchema = t.Object(
  {
    resourceAccess: t.Array(ResourceAccessSchema, {
      description:
        'The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource.',
    }),
    resourceAppId: t.Optional(
      t.String({
        description:
          'The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application.',
      }),
    ),
  },
  {
    additionalProperties: t.Object({}),
    description:
      'Specifies the set of OAuth 2.0 permission scopes and app roles under the specified resource that an application requires access to. The specified OAuth 2.0 permission scopes may be requested by client applications (through the requiredResourceAccess collection) when calling a resource application. The requiredResourceAccess property of the Application entity is a collection of RequiredResourceAccess.',
  },
)

export const ApplicationSchema = DirectoryObjectSchema

export const ApplicationBaseSchema = t.Object(
  {
    allowGuestsSignIn: t.Optional(
      t.Boolean({
        description:
          'A property on the application to indicate if the application accepts other IDPs or not or partially accepts.',
      }),
    ),
    allowPassthroughUsers: t.Optional(
      t.Boolean({
        description:
          'Indicates that the application supports pass through users who have no presence in the resource tenant.',
      }),
    ),
    appLogoUrl: t.Optional(
      t.String({ description: 'The url for the application logo image stored in a CDN.' }),
    ),
    appPermissions: t.Optional(
      t.Array(t.String(), { description: 'The application permissions.' }),
    ),
    appRoles: t.Optional(
      t.Array(AppRoleSchema, {
        description:
          'The collection of application roles that an application may declare. These roles can be assigned to users, groups or service principals.',
      }),
    ),
    availableToOtherTenants: t.Optional(
      t.Boolean({ description: 'Whether the application is available to other tenants.' }),
    ),
    errorUrl: t.Optional(
      t.String({
        description:
          'A URL provided by the author of the application to report errors when using the application.',
      }),
    ),
    groupMembershipClaims: t.Optional(GroupMembershipClaimsSchema),
    homepage: t.Optional(t.String({ description: 'The home page of the application.' })),
    informationalUrls: t.Optional(InformationalUrlSchema),
    isDeviceOnlyAuthSupported: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this application supports device authentication without a user. The default is false.',
      }),
    ),
    keyCredentials: t.Optional(
      t.Array(KeyCredentialSchema, { description: 'A collection of KeyCredential objects.' }),
    ),
    knownClientApplications: t.Optional(
      t.Array(t.String(), {
        description:
          'Client applications that are tied to this resource application. Consent to any of the known client applications will result in implicit consent to the resource application through a combined consent dialog (showing the OAuth permission scopes required by the client and the resource).',
      }),
    ),
    logoutUrl: t.Optional(t.String({ description: 'the url of the logout page' })),
    oauth2AllowImplicitFlow: t.Optional(
      t.Boolean({ description: 'Whether to allow implicit grant flow for OAuth2' }),
    ),
    oauth2AllowUrlPathMatching: t.Optional(
      t.Boolean({
        description:
          'Specifies whether during a token Request Azure AD will allow path matching of the redirect URI against the applications collection of replyURLs. The default is false.',
      }),
    ),
    oauth2Permissions: t.Optional(
      t.Array(OAuth2PermissionSchema, {
        description:
          'The collection of OAuth 2.0 permission scopes that the web API (resource) application exposes to client applications. These permission scopes may be granted to client applications during consent.',
      }),
    ),
    oauth2RequirePostResponse: t.Optional(
      t.Boolean({
        description:
          'Specifies whether, as part of OAuth 2.0 token requests, Azure AD will allow POST requests, as opposed to GET requests. The default is false, which specifies that only GET requests will be allowed.',
      }),
    ),
    optionalClaims: t.Optional(OptionalClaimsSchema),
    orgRestrictions: t.Optional(
      t.Array(t.String(), { description: 'A list of tenants allowed to access application.' }),
    ),
    passwordCredentials: t.Optional(
      t.Array(PasswordCredentialSchema, {
        description: 'A collection of PasswordCredential objects',
      }),
    ),
    preAuthorizedApplications: t.Optional(
      t.Array(PreAuthorizedApplicationSchema, {
        description: 'list of pre-authorized applications.',
      }),
    ),
    publicClient: t.Optional(
      t.Boolean({
        description:
          'Specifies whether this application is a public client (such as an installed application running on a mobile device). Default is false.',
      }),
    ),
    publisherDomain: t.Optional(
      t.String({ description: 'Reliable domain which can be used to identify an application.' }),
    ),
    replyUrls: t.Optional(
      t.Array(t.String(), { description: 'A collection of reply URLs for the application.' }),
    ),
    requiredResourceAccess: t.Optional(
      t.Array(RequiredResourceAccessSchema, {
        description:
          'Specifies resources that this application requires access to and the set of OAuth permission scopes and application roles that it needs under each of those resources. This pre-configuration of required resource access drives the consent experience.',
      }),
    ),
    samlMetadataUrl: t.Optional(
      t.String({ description: 'The URL to the SAML metadata for the application.' }),
    ),
    signInAudience: t.Optional(
      t.String({
        description:
          'Audience for signing in to the application (AzureADMyOrganization, AzureADAllOrganizations, AzureADAndMicrosoftAccounts).',
      }),
    ),
    wwwHomepage: t.Optional(t.String({ description: 'The primary Web page.' })),
  },
  {
    description: 'Active Directive Application common properties shared among GET, POST and PATCH',
  },
)

export const ApplicationCreateParametersSchema = ApplicationBaseSchema

export const ApplicationListResultSchema = t.Object(
  {
    'odata.nextLink': t.Optional(
      t.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: t.Optional(t.Array(ApplicationSchema, { description: 'A collection of applications.' })),
  },
  { description: 'Application list operation result.' },
)

export const ApplicationUpdateParametersSchema = ApplicationBaseSchema

export const CheckGroupMembershipParametersSchema = t.Object(
  {
    groupId: t.String({ description: 'The object ID of the group to check.' }),
    memberId: t.String({
      description:
        'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
    }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Request parameters for IsMemberOf API call.',
  },
)

export const CheckGroupMembershipResultSchema = t.Object(
  {
    value: t.Optional(
      t.Boolean({
        description:
          'True if the specified user, group, contact, or service principal has either direct or transitive membership in the specified group; otherwise, false.',
      }),
    ),
  },
  { additionalProperties: t.Object({}), description: 'Server response for IsMemberOf API call' },
)

export const DirectoryObjectListResultSchema = t.Object(
  {
    'odata.nextLink': t.Optional(
      t.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: t.Optional(
      t.Array(DirectoryObjectSchema, { description: 'A collection of DirectoryObject.' }),
    ),
  },
  { description: 'DirectoryObject list operation result.' },
)

export const DomainSchema = t.Object(
  {
    authenticationType: t.ReadonlyOptional(
      t.String({ description: 'the type of the authentication into the domain.', readOnly: true }),
    ),
    isDefault: t.ReadonlyOptional(
      t.Boolean({ description: 'if this is the default domain in the tenant.', readOnly: true }),
    ),
    isVerified: t.ReadonlyOptional(
      t.Boolean({ description: "if this domain's ownership is verified.", readOnly: true }),
    ),
    name: t.String({ description: 'the domain name.' }),
  },
  { additionalProperties: t.Object({}), description: 'Active Directory Domain information.' },
)

export const DomainListResultSchema = t.Object(
  { value: t.Optional(t.Array(DomainSchema, { description: 'the list of domains.' })) },
  { description: 'Server response for Get tenant domains API call.' },
)

export const ErrorMessageSchema = t.Object(
  { value: t.Optional(t.String({ description: 'Error message value.' })) },
  { description: 'Active Directory error message.' },
)

export const GetObjectsParametersSchema = t.Object(
  {
    includeDirectoryObjectReferences: t.Optional(
      t.Boolean({ description: 'If true, also searches for object IDs in the partner tenant.' }),
    ),
    objectIds: t.Optional(t.Array(t.String(), { description: 'The requested object IDs.' })),
    types: t.Optional(t.Array(t.String(), { description: 'The requested object types.' })),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Request parameters for the GetObjectsByObjectIds API.',
  },
)

export const OdataErrorSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Error code.' })),
    message: t.Optional(ErrorMessageSchema),
  },
  { description: 'Active Directory OData error information.' },
)

export const GraphErrorSchema = t.Object(
  { 'odata.error': t.Optional(OdataErrorSchema) },
  { description: 'Active Directory error information.' },
)

export const GroupAddMemberParametersSchema = t.Object(
  {
    url: t.String({
      description:
        'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
    }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Request parameters for adding a member to a group.',
  },
)

export const GroupCreateParametersSchema = t.Object(
  {
    displayName: t.String({ description: 'Group display name' }),
    mailEnabled: t.Literal(false, {
      description:
        'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
    }),
    mailNickname: t.String({ description: 'Mail nickname' }),
    securityEnabled: t.Literal(true, {
      description:
        'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
    }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Request parameters for creating a new group.',
  },
)

export const GroupGetMemberGroupsParametersSchema = t.Object(
  {
    securityEnabledOnly: t.Boolean({
      description:
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
    }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Request parameters for GetMemberGroups API call.',
  },
)

export const GroupGetMemberGroupsResultSchema = t.Object(
  {
    value: t.Optional(
      t.Array(t.String(), {
        description: 'A collection of group IDs of which the group is a member.',
      }),
    ),
  },
  { description: 'Server response for GetMemberGroups API call.' },
)

export const GroupListResultSchema = t.Object(
  {
    'odata.nextLink': t.Optional(
      t.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: t.Optional(
      t.Array(ADGroupSchema, { description: 'A collection of Active Directory groups.' }),
    ),
  },
  { description: 'Server response for Get tenant groups API call' },
)

export const KeyCredentialListResultSchema = t.Object(
  {
    value: t.Optional(
      t.Array(KeyCredentialSchema, { description: 'A collection of KeyCredentials.' }),
    ),
  },
  { description: 'KeyCredential list operation result.' },
)

export const KeyCredentialsUpdateParametersSchema = t.Object(
  { value: t.Array(KeyCredentialSchema, { description: 'A collection of KeyCredentials.' }) },
  { description: 'Request parameters for a KeyCredentials update operation' },
)

export const OAuth2PermissionGrantSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        description:
          "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
      }),
    ),
    consentType: t.Optional(
      t.UnionEnum(['AllPrincipals', 'Principal'], {
        description:
          'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
        default: undefined,
      }),
    ),
    expiryTime: t.Optional(t.String({ description: 'Expiry time for TTL' })),
    objectId: t.Optional(t.String({ description: 'The id of the permission grant' })),
    'odata.type': t.Optional(
      t.String({ description: 'Microsoft.DirectoryServices.OAuth2PermissionGrant' }),
    ),
    principalId: t.Optional(
      t.String({
        description:
          'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
      }),
    ),
    resourceId: t.Optional(
      t.String({ description: 'Object Id of the resource you want to grant' }),
    ),
    scope: t.Optional(
      t.String({
        description:
          'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
      }),
    ),
    startTime: t.Optional(t.String({ description: 'Start time for TTL' })),
  },
  {
    example: {
      clientId: 'clientId',
      consentType: 'consentType',
      expiryTime: 'expiryTime',
      'odata.type': 'odata.type',
      principalId: '',
      resourceId: 'resourceId',
      scope: 'scope',
      startTime: 'startTime',
    },
  },
)

export const OAuth2PermissionGrantListResultSchema = t.Object(
  {
    'odata.nextLink': t.Optional(
      t.String({ description: 'the URL to get the next set of results.' }),
    ),
    value: t.Optional(
      t.Array(OAuth2PermissionGrantSchema, {
        description: 'the list of oauth2 permissions grants',
      }),
    ),
  },
  { description: 'Server response for get oauth2 permissions grants' },
)

export const PasswordCredentialListResultSchema = t.Object(
  {
    value: t.Optional(
      t.Array(PasswordCredentialSchema, { description: 'A collection of PasswordCredentials.' }),
    ),
  },
  { description: 'PasswordCredential list operation result.' },
)

export const PasswordCredentialsUpdateParametersSchema = t.Object(
  {
    value: t.Array(PasswordCredentialSchema, {
      description: 'A collection of PasswordCredentials.',
    }),
  },
  { description: 'Request parameters for a PasswordCredentials update operation.' },
)

export const PasswordProfileSchema = t.Object(
  {
    forceChangePasswordNextLogin: t.Optional(
      t.Boolean({ description: 'Whether to force a password change on next login.' }),
    ),
    password: t.String({ description: 'Password' }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'The password profile associated with a user.',
  },
)

export const ServicePrincipalSchema = DirectoryObjectSchema

export const ServicePrincipalBaseSchema = t.Object(
  {
    accountEnabled: t.Optional(
      t.Boolean({ description: 'whether or not the service principal account is enabled' }),
    ),
    appRoleAssignmentRequired: t.Optional(
      t.Boolean({
        description:
          'Specifies whether an AppRoleAssignment to a user or group is required before Azure AD will issue a user or access token to the application.',
      }),
    ),
    keyCredentials: t.Optional(
      t.Array(KeyCredentialSchema, {
        description: 'The collection of key credentials associated with the service principal.',
      }),
    ),
    passwordCredentials: t.Optional(
      t.Array(PasswordCredentialSchema, {
        description:
          'The collection of password credentials associated with the service principal.',
      }),
    ),
    servicePrincipalType: t.Optional(
      t.String({ description: 'the type of the service principal' }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional list of tags that you can apply to your service principals. Not nullable.',
      }),
    ),
  },
  {
    description:
      'Active Directory service principal common properties shared among GET, POST and PATCH',
  },
)

export const ServicePrincipalCreateParametersSchema = ServicePrincipalBaseSchema

export const ServicePrincipalListResultSchema = t.Object(
  {
    'odata.nextLink': t.Optional(
      t.String({ description: 'the URL to get the next set of results.' }),
    ),
    value: t.Optional(
      t.Array(ServicePrincipalSchema, { description: 'the list of service principals.' }),
    ),
  },
  { description: 'Server response for get tenant service principals API call.' },
)

export const ServicePrincipalObjectResultSchema = t.Object(
  {
    'odata.metadata': t.Optional(t.String({ description: 'The URL representing edm equivalent.' })),
    value: t.Optional(
      t.String({
        description: 'The Object ID of the service principal with the specified application ID.',
      }),
    ),
  },
  { description: 'Service Principal Object Result.' },
)

export const ServicePrincipalUpdateParametersSchema = ServicePrincipalBaseSchema

export const SignInNameSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          "A string value that can be used to classify user sign-in types in your directory, such as 'emailAddress' or 'userName'.",
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          "The sign-in used by the local account. Must be unique across the company/tenant. For example, 'johnc@example.com'.",
      }),
    ),
  },
  {
    additionalProperties: t.Object({}),
    description:
      'Contains information about a sign-in name of a local account user in an Azure Active Directory B2C tenant.',
  },
)

export const UserSchema = DirectoryObjectSchema

export const UserBaseSchema = t.Object(
  {
    givenName: t.Optional(t.String({ description: 'The given name for the user.' })),
    immutableId: t.Optional(
      t.String({
        description:
          "This must be specified if you are using a federated domain for the user's userPrincipalName (UPN) property when creating a new user account. It is used to associate an on-premises Active Directory user account with their Azure AD user object.",
      }),
    ),
    surname: t.Optional(
      t.String({ description: "The user's surname (family name or last name)." }),
    ),
    usageLocation: t.Optional(
      t.String({
        description:
          'A two letter country code (ISO standard 3166). Required for users that will be assigned licenses due to legal requirement to check for availability of services in countries. Examples include: "US", "JP", and "GB".',
      }),
    ),
    userType: t.Optional(
      t.UnionEnum(['Member', 'Guest'], {
        description:
          "A string value that can be used to classify user types in your directory, such as 'Member' and 'Guest'.",
        default: undefined,
      }),
    ),
  },
  { additionalProperties: t.Object({}) },
)

export const UserCreateParametersSchema = UserBaseSchema

export const UserGetMemberGroupsParametersSchema = t.Object(
  {
    securityEnabledOnly: t.Boolean({
      description:
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
    }),
  },
  {
    additionalProperties: t.Object({}),
    description: 'Request parameters for GetMemberGroups API call.',
  },
)

export const UserGetMemberGroupsResultSchema = t.Object(
  {
    value: t.Optional(
      t.Array(t.String(), {
        description: 'A collection of group IDs of which the user is a member.',
      }),
    ),
  },
  { description: 'Server response for GetMemberGroups API call.' },
)

export const UserListResultSchema = t.Object(
  {
    'odata.nextLink': t.Optional(
      t.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: t.Optional(t.Array(UserSchema, { description: 'the list of users.' })),
  },
  { description: 'Server response for Get tenant users API call.' },
)

export const UserUpdateParametersSchema = UserBaseSchema
