import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DirectoryObjectSchema = Type.Object(
  {
    deletionTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time at which the directory object was deleted.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    objectId: Type.Optional(Type.String({ description: 'The object ID.', readOnly: true })),
    objectType: Type.String({ description: 'The object type.' }),
  },
  {
    ref: 'DirectoryObject',
    additionalProperties: Type.Object({}),
    description: 'Represents an Azure Active Directory object.',
  },
)

export type DirectoryObject = Static<typeof DirectoryObjectSchema>

export const ADGroupSchema = DirectoryObjectSchema

export type ADGroup = Static<typeof ADGroupSchema>

export const AddOwnerParametersSchema = Type.Object(
  {
    url: Type.String({
      description:
        'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
    }),
  },
  {
    ref: 'AddOwnerParameters',
    additionalProperties: Type.Object({}),
    description: 'Request parameters for adding a owner to an application.',
  },
)

export type AddOwnerParameters = Static<typeof AddOwnerParametersSchema>

export const AppRoleSchema = Type.Object(
  {
    allowedMemberTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Specifies whether this app role definition can be assigned to users and groups by setting to 'User', or to other applications (that are accessing this application in daemon service scenarios) by setting to 'Application', or to both. ",
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Permission help text that appears in the admin app assignment and consent experiences.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Display name for the permission that appears in the admin consent and app assignment experiences.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Unique role identifier inside the appRoles collection.' }),
    ),
    isEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When creating or updating a role definition, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Specifies the value of the roles claim that the application should expect in the authentication and access tokens.',
      }),
    ),
  },
  { ref: 'AppRole' },
)

export type AppRole = Static<typeof AppRoleSchema>

export const AppRoleAssignmentSchema = DirectoryObjectSchema

export type AppRoleAssignment = Static<typeof AppRoleAssignmentSchema>

export const AppRoleAssignmentListResultSchema = Type.Object(
  {
    'odata.nextLink': Type.Optional(
      Type.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: Type.Optional(
      Type.Array(AppRoleAssignmentSchema, { description: 'A collection of AppRoleAssignment.' }),
    ),
  },
  { ref: 'AppRoleAssignmentListResult', description: 'AppRoleAssignment list operation result.' },
)

export type AppRoleAssignmentListResult = Static<typeof AppRoleAssignmentListResultSchema>

export const GroupMembershipClaimsSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('SecurityGroup'), Type.Literal('All')],
  {
    ref: 'GroupMembershipClaims',
    description:
      'Configures the groups claim issued in a user or OAuth 2.0 access token that the app expects.',
  },
)

export type GroupMembershipClaims = Static<typeof GroupMembershipClaimsSchema>

export const InformationalUrlSchema = Type.Object(
  {
    marketing: Type.Optional(Type.String({ description: 'The marketing URI' })),
    privacy: Type.Optional(Type.String({ description: 'The privacy policy URI' })),
    support: Type.Optional(Type.String({ description: 'The support URI' })),
    termsOfService: Type.Optional(Type.String({ description: 'The terms of service URI' })),
  },
  {
    ref: 'InformationalUrl',
    description:
      'Represents a group of URIs that provide terms of service, marketing, support and privacy policy information about an application. The default value for each string is null.',
  },
)

export type InformationalUrl = Static<typeof InformationalUrlSchema>

export const KeyCredentialSchema = Type.Object(
  {
    customKeyIdentifier: Type.Optional(Type.String({ description: 'Custom Key Identifier' })),
    endDate: Type.Optional(Type.String({ format: 'date-time', description: 'End date.' })),
    keyId: Type.Optional(Type.String({ description: 'Key ID.' })),
    startDate: Type.Optional(Type.String({ format: 'date-time', description: 'Start date.' })),
    type: Type.Optional(
      Type.String({
        description: "Type. Acceptable values are 'AsymmetricX509Cert' and 'Symmetric'.",
      }),
    ),
    usage: Type.Optional(
      Type.String({ description: "Usage. Acceptable values are 'Verify' and 'Sign'." }),
    ),
    value: Type.Optional(Type.String({ description: 'Key value.' })),
  },
  {
    ref: 'KeyCredential',
    additionalProperties: Type.Object({}),
    description: 'Active Directory Key Credential information.',
  },
)

export type KeyCredential = Static<typeof KeyCredentialSchema>

export const OAuth2PermissionSchema = Type.Object(
  {
    adminConsentDescription: Type.Optional(
      Type.String({
        description:
          'Permission help text that appears in the admin consent and app assignment experiences.',
      }),
    ),
    adminConsentDisplayName: Type.Optional(
      Type.String({
        description:
          'Display name for the permission that appears in the admin consent and app assignment experiences.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique scope permission identifier inside the oauth2Permissions collection.',
      }),
    ),
    isEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When creating or updating a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. ',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Specifies whether this scope permission can be consented to by an end user, or whether it is a tenant-wide permission that must be consented to by a Company Administrator. Possible values are "User" or "Admin".',
      }),
    ),
    userConsentDescription: Type.Optional(
      Type.String({
        description: 'Permission help text that appears in the end user consent experience.',
      }),
    ),
    userConsentDisplayName: Type.Optional(
      Type.String({
        description:
          'Display name for the permission that appears in the end user consent experience.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the scope claim that the resource application should expect in the OAuth 2.0 access token.',
      }),
    ),
  },
  {
    ref: 'OAuth2Permission',
    description:
      'Represents an OAuth 2.0 delegated permission scope. The specified OAuth 2.0 delegated permission scopes may be requested by client applications (through the requiredResourceAccess collection on the Application object) when calling a resource application. The oauth2Permissions property of the ServicePrincipal entity and of the Application entity is a collection of OAuth2Permission.',
  },
)

export type OAuth2Permission = Static<typeof OAuth2PermissionSchema>

export const OptionalClaimSchema = Type.Object(
  {
    additionalProperties: Type.Optional(Type.Object({})),
    essential: Type.Optional(Type.Boolean({ description: 'Is this a required claim.' })),
    name: Type.Optional(Type.String({ description: 'Claim name.' })),
    source: Type.Optional(Type.String({ description: 'Claim source.' })),
  },
  { ref: 'OptionalClaim', description: 'Specifying the claims to be included in a token.' },
)

export type OptionalClaim = Static<typeof OptionalClaimSchema>

export const OptionalClaimsSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.Array(OptionalClaimSchema, {
        description: 'Optional claims requested to be included in the access token.',
      }),
    ),
    idToken: Type.Optional(
      Type.Array(OptionalClaimSchema, {
        description: 'Optional claims requested to be included in the id token.',
      }),
    ),
    samlToken: Type.Optional(
      Type.Array(OptionalClaimSchema, {
        description: 'Optional claims requested to be included in the saml token.',
      }),
    ),
  },
  { ref: 'OptionalClaims', description: 'Specifying the claims to be included in the token.' },
)

export type OptionalClaims = Static<typeof OptionalClaimsSchema>

export const PasswordCredentialSchema = Type.Object(
  {
    customKeyIdentifier: Type.Optional(Type.String({ description: 'Custom Key Identifier' })),
    endDate: Type.Optional(Type.String({ format: 'date-time', description: 'End date.' })),
    keyId: Type.Optional(Type.String({ description: 'Key ID.' })),
    startDate: Type.Optional(Type.String({ format: 'date-time', description: 'Start date.' })),
    value: Type.Optional(Type.String({ description: 'Key value.' })),
  },
  {
    ref: 'PasswordCredential',
    additionalProperties: Type.Object({}),
    description: 'Active Directory Password Credential information.',
  },
)

export type PasswordCredential = Static<typeof PasswordCredentialSchema>

export const PreAuthorizedApplicationExtensionSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(Type.String(), { description: "The extension's conditions." }),
    ),
  },
  {
    ref: 'PreAuthorizedApplicationExtension',
    description:
      'Representation of an app PreAuthorizedApplicationExtension required by a pre authorized client app.',
  },
)

export type PreAuthorizedApplicationExtension = Static<
  typeof PreAuthorizedApplicationExtensionSchema
>

export const PreAuthorizedApplicationPermissionSchema = Type.Object(
  {
    accessGrants: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of permissions.' }),
    ),
    directAccessGrant: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the permission set is DirectAccess or impersonation.',
      }),
    ),
  },
  {
    ref: 'PreAuthorizedApplicationPermission',
    description: 'Contains information about the pre-authorized permissions.',
  },
)

export type PreAuthorizedApplicationPermission = Static<
  typeof PreAuthorizedApplicationPermissionSchema
>

export const PreAuthorizedApplicationSchema = Type.Object(
  {
    appId: Type.Optional(Type.String({ description: 'Represents the application id.' })),
    extensions: Type.Optional(
      Type.Array(PreAuthorizedApplicationExtensionSchema, {
        description: 'Collection of extensions from the resource application.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(PreAuthorizedApplicationPermissionSchema, {
        description:
          'Collection of required app permissions/entitlements from the resource application.',
      }),
    ),
  },
  {
    ref: 'PreAuthorizedApplication',
    description: 'Contains information about pre authorized client application.',
  },
)

export type PreAuthorizedApplication = Static<typeof PreAuthorizedApplicationSchema>

export const ResourceAccessSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier for one of the OAuth2Permission or AppRole instances that the resource application exposes.',
    }),
    type: Type.Optional(
      Type.String({
        description:
          'Specifies whether the id property references an OAuth2Permission or an AppRole. Possible values are "scope" or "role".',
      }),
    ),
  },
  {
    ref: 'ResourceAccess',
    additionalProperties: Type.Object({}),
    description:
      'Specifies an OAuth 2.0 permission scope or an app role that an application requires. The resourceAccess property of the RequiredResourceAccess type is a collection of ResourceAccess.',
  },
)

export type ResourceAccess = Static<typeof ResourceAccessSchema>

export const RequiredResourceAccessSchema = Type.Object(
  {
    resourceAccess: Type.Array(ResourceAccessSchema, {
      description:
        'The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource.',
    }),
    resourceAppId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application.',
      }),
    ),
  },
  {
    ref: 'RequiredResourceAccess',
    additionalProperties: Type.Object({}),
    description:
      'Specifies the set of OAuth 2.0 permission scopes and app roles under the specified resource that an application requires access to. The specified OAuth 2.0 permission scopes may be requested by client applications (through the requiredResourceAccess collection) when calling a resource application. The requiredResourceAccess property of the Application entity is a collection of RequiredResourceAccess.',
  },
)

export type RequiredResourceAccess = Static<typeof RequiredResourceAccessSchema>

export const ApplicationSchema = DirectoryObjectSchema

export type Application = Static<typeof ApplicationSchema>

export const ApplicationBaseSchema = Type.Object(
  {
    allowGuestsSignIn: Type.Optional(
      Type.Boolean({
        description:
          'A property on the application to indicate if the application accepts other IDPs or not or partially accepts.',
      }),
    ),
    allowPassthroughUsers: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the application supports pass through users who have no presence in the resource tenant.',
      }),
    ),
    appLogoUrl: Type.Optional(
      Type.String({ description: 'The url for the application logo image stored in a CDN.' }),
    ),
    appPermissions: Type.Optional(
      Type.Array(Type.String(), { description: 'The application permissions.' }),
    ),
    appRoles: Type.Optional(
      Type.Array(AppRoleSchema, {
        description:
          'The collection of application roles that an application may declare. These roles can be assigned to users, groups or service principals.',
      }),
    ),
    availableToOtherTenants: Type.Optional(
      Type.Boolean({ description: 'Whether the application is available to other tenants.' }),
    ),
    errorUrl: Type.Optional(
      Type.String({
        description:
          'A URL provided by the author of the application to report errors when using the application.',
      }),
    ),
    groupMembershipClaims: Type.Optional(GroupMembershipClaimsSchema),
    homepage: Type.Optional(Type.String({ description: 'The home page of the application.' })),
    informationalUrls: Type.Optional(InformationalUrlSchema),
    isDeviceOnlyAuthSupported: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether this application supports device authentication without a user. The default is false.',
      }),
    ),
    keyCredentials: Type.Optional(
      Type.Array(KeyCredentialSchema, { description: 'A collection of KeyCredential objects.' }),
    ),
    knownClientApplications: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Client applications that are tied to this resource application. Consent to any of the known client applications will result in implicit consent to the resource application through a combined consent dialog (showing the OAuth permission scopes required by the client and the resource).',
      }),
    ),
    logoutUrl: Type.Optional(Type.String({ description: 'the url of the logout page' })),
    oauth2AllowImplicitFlow: Type.Optional(
      Type.Boolean({ description: 'Whether to allow implicit grant flow for OAuth2' }),
    ),
    oauth2AllowUrlPathMatching: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether during a token Request Azure AD will allow path matching of the redirect URI against the applications collection of replyURLs. The default is false.',
      }),
    ),
    oauth2Permissions: Type.Optional(
      Type.Array(OAuth2PermissionSchema, {
        description:
          'The collection of OAuth 2.0 permission scopes that the web API (resource) application exposes to client applications. These permission scopes may be granted to client applications during consent.',
      }),
    ),
    oauth2RequirePostResponse: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether, as part of OAuth 2.0 token requests, Azure AD will allow POST requests, as opposed to GET requests. The default is false, which specifies that only GET requests will be allowed.',
      }),
    ),
    optionalClaims: Type.Optional(OptionalClaimsSchema),
    orgRestrictions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of tenants allowed to access application.',
      }),
    ),
    passwordCredentials: Type.Optional(
      Type.Array(PasswordCredentialSchema, {
        description: 'A collection of PasswordCredential objects',
      }),
    ),
    preAuthorizedApplications: Type.Optional(
      Type.Array(PreAuthorizedApplicationSchema, {
        description: 'list of pre-authorized applications.',
      }),
    ),
    publicClient: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether this application is a public client (such as an installed application running on a mobile device). Default is false.',
      }),
    ),
    publisherDomain: Type.Optional(
      Type.String({ description: 'Reliable domain which can be used to identify an application.' }),
    ),
    replyUrls: Type.Optional(
      Type.Array(Type.String(), { description: 'A collection of reply URLs for the application.' }),
    ),
    requiredResourceAccess: Type.Optional(
      Type.Array(RequiredResourceAccessSchema, {
        description:
          'Specifies resources that this application requires access to and the set of OAuth permission scopes and application roles that it needs under each of those resources. This pre-configuration of required resource access drives the consent experience.',
      }),
    ),
    samlMetadataUrl: Type.Optional(
      Type.String({ description: 'The URL to the SAML metadata for the application.' }),
    ),
    signInAudience: Type.Optional(
      Type.String({
        description:
          'Audience for signing in to the application (AzureADMyOrganization, AzureADAllOrganizations, AzureADAndMicrosoftAccounts).',
      }),
    ),
    wwwHomepage: Type.Optional(Type.String({ description: 'The primary Web page.' })),
  },
  {
    ref: 'ApplicationBase',
    description: 'Active Directive Application common properties shared among GET, POST and PATCH',
  },
)

export type ApplicationBase = Static<typeof ApplicationBaseSchema>

export const ApplicationCreateParametersSchema = ApplicationBaseSchema

export type ApplicationCreateParameters = Static<typeof ApplicationCreateParametersSchema>

export const ApplicationListResultSchema = Type.Object(
  {
    'odata.nextLink': Type.Optional(
      Type.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: Type.Optional(
      Type.Array(ApplicationSchema, { description: 'A collection of applications.' }),
    ),
  },
  { ref: 'ApplicationListResult', description: 'Application list operation result.' },
)

export type ApplicationListResult = Static<typeof ApplicationListResultSchema>

export const ApplicationUpdateParametersSchema = ApplicationBaseSchema

export type ApplicationUpdateParameters = Static<typeof ApplicationUpdateParametersSchema>

export const CheckGroupMembershipParametersSchema = Type.Object(
  {
    groupId: Type.String({ description: 'The object ID of the group to check.' }),
    memberId: Type.String({
      description:
        'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
    }),
  },
  {
    ref: 'CheckGroupMembershipParameters',
    additionalProperties: Type.Object({}),
    description: 'Request parameters for IsMemberOf API call.',
  },
)

export type CheckGroupMembershipParameters = Static<typeof CheckGroupMembershipParametersSchema>

export const CheckGroupMembershipResultSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Boolean({
        description:
          'True if the specified user, group, contact, or service principal has either direct or transitive membership in the specified group; otherwise, false.',
      }),
    ),
  },
  {
    ref: 'CheckGroupMembershipResult',
    additionalProperties: Type.Object({}),
    description: 'Server response for IsMemberOf API call',
  },
)

export type CheckGroupMembershipResult = Static<typeof CheckGroupMembershipResultSchema>

export const DirectoryObjectListResultSchema = Type.Object(
  {
    'odata.nextLink': Type.Optional(
      Type.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: Type.Optional(
      Type.Array(DirectoryObjectSchema, { description: 'A collection of DirectoryObject.' }),
    ),
  },
  { ref: 'DirectoryObjectListResult', description: 'DirectoryObject list operation result.' },
)

export type DirectoryObjectListResult = Static<typeof DirectoryObjectListResultSchema>

export const DomainSchema = Type.Object(
  {
    authenticationType: Type.Optional(
      Type.String({
        description: 'the type of the authentication into the domain.',
        readOnly: true,
      }),
    ),
    isDefault: Type.Optional(
      Type.Boolean({ description: 'if this is the default domain in the tenant.', readOnly: true }),
    ),
    isVerified: Type.Optional(
      Type.Boolean({ description: "if this domain's ownership is verified.", readOnly: true }),
    ),
    name: Type.String({ description: 'the domain name.' }),
  },
  {
    ref: 'Domain',
    additionalProperties: Type.Object({}),
    description: 'Active Directory Domain information.',
  },
)

export type Domain = Static<typeof DomainSchema>

export const DomainListResultSchema = Type.Object(
  { value: Type.Optional(Type.Array(DomainSchema, { description: 'the list of domains.' })) },
  { ref: 'DomainListResult', description: 'Server response for Get tenant domains API call.' },
)

export type DomainListResult = Static<typeof DomainListResultSchema>

export const ErrorMessageSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'Error message value.' })) },
  { ref: 'ErrorMessage', description: 'Active Directory error message.' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const GetObjectsParametersSchema = Type.Object(
  {
    includeDirectoryObjectReferences: Type.Optional(
      Type.Boolean({ description: 'If true, also searches for object IDs in the partner tenant.' }),
    ),
    objectIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The requested object IDs.' }),
    ),
    types: Type.Optional(Type.Array(Type.String(), { description: 'The requested object types.' })),
  },
  {
    ref: 'GetObjectsParameters',
    additionalProperties: Type.Object({}),
    description: 'Request parameters for the GetObjectsByObjectIds API.',
  },
)

export type GetObjectsParameters = Static<typeof GetObjectsParametersSchema>

export const OdataErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Error code.' })),
    message: Type.Optional(ErrorMessageSchema),
  },
  { ref: 'OdataError', description: 'Active Directory OData error information.' },
)

export type OdataError = Static<typeof OdataErrorSchema>

export const GraphErrorSchema = Type.Object(
  { 'odata.error': Type.Optional(OdataErrorSchema) },
  { ref: 'GraphError', description: 'Active Directory error information.' },
)

export type GraphError = Static<typeof GraphErrorSchema>

export const GroupAddMemberParametersSchema = Type.Object(
  {
    url: Type.String({
      description:
        'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
    }),
  },
  {
    ref: 'GroupAddMemberParameters',
    additionalProperties: Type.Object({}),
    description: 'Request parameters for adding a member to a group.',
  },
)

export type GroupAddMemberParameters = Static<typeof GroupAddMemberParametersSchema>

export const GroupCreateParametersSchema = Type.Object(
  {
    displayName: Type.String({ description: 'Group display name' }),
    mailEnabled: Type.Literal(false, {
      description:
        'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
    }),
    mailNickname: Type.String({ description: 'Mail nickname' }),
    securityEnabled: Type.Literal(true, {
      description:
        'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
    }),
  },
  {
    ref: 'GroupCreateParameters',
    additionalProperties: Type.Object({}),
    description: 'Request parameters for creating a new group.',
  },
)

export type GroupCreateParameters = Static<typeof GroupCreateParametersSchema>

export const GroupGetMemberGroupsParametersSchema = Type.Object(
  {
    securityEnabledOnly: Type.Boolean({
      description:
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
    }),
  },
  {
    ref: 'GroupGetMemberGroupsParameters',
    additionalProperties: Type.Object({}),
    description: 'Request parameters for GetMemberGroups API call.',
  },
)

export type GroupGetMemberGroupsParameters = Static<typeof GroupGetMemberGroupsParametersSchema>

export const GroupGetMemberGroupsResultSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A collection of group IDs of which the group is a member.',
      }),
    ),
  },
  {
    ref: 'GroupGetMemberGroupsResult',
    description: 'Server response for GetMemberGroups API call.',
  },
)

export type GroupGetMemberGroupsResult = Static<typeof GroupGetMemberGroupsResultSchema>

export const GroupListResultSchema = Type.Object(
  {
    'odata.nextLink': Type.Optional(
      Type.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: Type.Optional(
      Type.Array(ADGroupSchema, { description: 'A collection of Active Directory groups.' }),
    ),
  },
  { ref: 'GroupListResult', description: 'Server response for Get tenant groups API call' },
)

export type GroupListResult = Static<typeof GroupListResultSchema>

export const KeyCredentialListResultSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Array(KeyCredentialSchema, { description: 'A collection of KeyCredentials.' }),
    ),
  },
  { ref: 'KeyCredentialListResult', description: 'KeyCredential list operation result.' },
)

export type KeyCredentialListResult = Static<typeof KeyCredentialListResultSchema>

export const KeyCredentialsUpdateParametersSchema = Type.Object(
  { value: Type.Array(KeyCredentialSchema, { description: 'A collection of KeyCredentials.' }) },
  {
    ref: 'KeyCredentialsUpdateParameters',
    description: 'Request parameters for a KeyCredentials update operation',
  },
)

export type KeyCredentialsUpdateParameters = Static<typeof KeyCredentialsUpdateParametersSchema>

export const OAuth2PermissionGrantSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        description:
          "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
      }),
    ),
    consentType: Type.Optional(
      Type.Union([Type.Literal('AllPrincipals'), Type.Literal('Principal')], {
        description:
          'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
      }),
    ),
    expiryTime: Type.Optional(Type.String({ description: 'Expiry time for TTL' })),
    objectId: Type.Optional(Type.String({ description: 'The id of the permission grant' })),
    'odata.type': Type.Optional(
      Type.String({ description: 'Microsoft.DirectoryServices.OAuth2PermissionGrant' }),
    ),
    principalId: Type.Optional(
      Type.String({
        description:
          'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({ description: 'Object Id of the resource you want to grant' }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
      }),
    ),
    startTime: Type.Optional(Type.String({ description: 'Start time for TTL' })),
  },
  {
    ref: 'OAuth2PermissionGrant',
    examples: [
      {
        clientId: 'clientId',
        consentType: 'consentType',
        expiryTime: 'expiryTime',
        'odata.type': 'odata.type',
        principalId: '',
        resourceId: 'resourceId',
        scope: 'scope',
        startTime: 'startTime',
      },
    ],
  },
)

export type OAuth2PermissionGrant = Static<typeof OAuth2PermissionGrantSchema>

export const OAuth2PermissionGrantListResultSchema = Type.Object(
  {
    'odata.nextLink': Type.Optional(
      Type.String({ description: 'the URL to get the next set of results.' }),
    ),
    value: Type.Optional(
      Type.Array(OAuth2PermissionGrantSchema, {
        description: 'the list of oauth2 permissions grants',
      }),
    ),
  },
  {
    ref: 'OAuth2PermissionGrantListResult',
    description: 'Server response for get oauth2 permissions grants',
  },
)

export type OAuth2PermissionGrantListResult = Static<typeof OAuth2PermissionGrantListResultSchema>

export const PasswordCredentialListResultSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Array(PasswordCredentialSchema, { description: 'A collection of PasswordCredentials.' }),
    ),
  },
  { ref: 'PasswordCredentialListResult', description: 'PasswordCredential list operation result.' },
)

export type PasswordCredentialListResult = Static<typeof PasswordCredentialListResultSchema>

export const PasswordCredentialsUpdateParametersSchema = Type.Object(
  {
    value: Type.Array(PasswordCredentialSchema, {
      description: 'A collection of PasswordCredentials.',
    }),
  },
  {
    ref: 'PasswordCredentialsUpdateParameters',
    description: 'Request parameters for a PasswordCredentials update operation.',
  },
)

export type PasswordCredentialsUpdateParameters = Static<
  typeof PasswordCredentialsUpdateParametersSchema
>

export const PasswordProfileSchema = Type.Object(
  {
    forceChangePasswordNextLogin: Type.Optional(
      Type.Boolean({ description: 'Whether to force a password change on next login.' }),
    ),
    password: Type.String({ description: 'Password' }),
  },
  {
    ref: 'PasswordProfile',
    additionalProperties: Type.Object({}),
    description: 'The password profile associated with a user.',
  },
)

export type PasswordProfile = Static<typeof PasswordProfileSchema>

export const ServicePrincipalSchema = DirectoryObjectSchema

export type ServicePrincipal = Static<typeof ServicePrincipalSchema>

export const ServicePrincipalBaseSchema = Type.Object(
  {
    accountEnabled: Type.Optional(
      Type.Boolean({ description: 'whether or not the service principal account is enabled' }),
    ),
    appRoleAssignmentRequired: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether an AppRoleAssignment to a user or group is required before Azure AD will issue a user or access token to the application.',
      }),
    ),
    keyCredentials: Type.Optional(
      Type.Array(KeyCredentialSchema, {
        description: 'The collection of key credentials associated with the service principal.',
      }),
    ),
    passwordCredentials: Type.Optional(
      Type.Array(PasswordCredentialSchema, {
        description:
          'The collection of password credentials associated with the service principal.',
      }),
    ),
    servicePrincipalType: Type.Optional(
      Type.String({ description: 'the type of the service principal' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional list of tags that you can apply to your service principals. Not nullable.',
      }),
    ),
  },
  {
    ref: 'ServicePrincipalBase',
    description:
      'Active Directory service principal common properties shared among GET, POST and PATCH',
  },
)

export type ServicePrincipalBase = Static<typeof ServicePrincipalBaseSchema>

export const ServicePrincipalCreateParametersSchema = ServicePrincipalBaseSchema

export type ServicePrincipalCreateParameters = Static<typeof ServicePrincipalCreateParametersSchema>

export const ServicePrincipalListResultSchema = Type.Object(
  {
    'odata.nextLink': Type.Optional(
      Type.String({ description: 'the URL to get the next set of results.' }),
    ),
    value: Type.Optional(
      Type.Array(ServicePrincipalSchema, { description: 'the list of service principals.' }),
    ),
  },
  {
    ref: 'ServicePrincipalListResult',
    description: 'Server response for get tenant service principals API call.',
  },
)

export type ServicePrincipalListResult = Static<typeof ServicePrincipalListResultSchema>

export const ServicePrincipalObjectResultSchema = Type.Object(
  {
    'odata.metadata': Type.Optional(
      Type.String({ description: 'The URL representing edm equivalent.' }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The Object ID of the service principal with the specified application ID.',
      }),
    ),
  },
  { ref: 'ServicePrincipalObjectResult', description: 'Service Principal Object Result.' },
)

export type ServicePrincipalObjectResult = Static<typeof ServicePrincipalObjectResultSchema>

export const ServicePrincipalUpdateParametersSchema = ServicePrincipalBaseSchema

export type ServicePrincipalUpdateParameters = Static<typeof ServicePrincipalUpdateParametersSchema>

export const SignInNameSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "A string value that can be used to classify user sign-in types in your directory, such as 'emailAddress' or 'userName'.",
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          "The sign-in used by the local account. Must be unique across the company/tenant. For example, 'johnc@example.com'.",
      }),
    ),
  },
  {
    ref: 'SignInName',
    additionalProperties: Type.Object({}),
    description:
      'Contains information about a sign-in name of a local account user in an Azure Active Directory B2C tenant.',
  },
)

export type SignInName = Static<typeof SignInNameSchema>

export const UserSchema = DirectoryObjectSchema

export type User = Static<typeof UserSchema>

export const UserBaseSchema = Type.Object(
  {
    givenName: Type.Optional(Type.String({ description: 'The given name for the user.' })),
    immutableId: Type.Optional(
      Type.String({
        description:
          "This must be specified if you are using a federated domain for the user's userPrincipalName (UPN) property when creating a new user account. It is used to associate an on-premises Active Directory user account with their Azure AD user object.",
      }),
    ),
    surname: Type.Optional(
      Type.String({ description: "The user's surname (family name or last name)." }),
    ),
    usageLocation: Type.Optional(
      Type.String({
        description:
          'A two letter country code (ISO standard 3166). Required for users that will be assigned licenses due to legal requirement to check for availability of services in countries. Examples include: "US", "JP", and "GB".',
      }),
    ),
    userType: Type.Optional(
      Type.Union([Type.Literal('Member'), Type.Literal('Guest')], {
        description:
          "A string value that can be used to classify user types in your directory, such as 'Member' and 'Guest'.",
      }),
    ),
  },
  { ref: 'UserBase', additionalProperties: Type.Object({}) },
)

export type UserBase = Static<typeof UserBaseSchema>

export const UserCreateParametersSchema = UserBaseSchema

export type UserCreateParameters = Static<typeof UserCreateParametersSchema>

export const UserGetMemberGroupsParametersSchema = Type.Object(
  {
    securityEnabledOnly: Type.Boolean({
      description:
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
    }),
  },
  {
    ref: 'UserGetMemberGroupsParameters',
    additionalProperties: Type.Object({}),
    description: 'Request parameters for GetMemberGroups API call.',
  },
)

export type UserGetMemberGroupsParameters = Static<typeof UserGetMemberGroupsParametersSchema>

export const UserGetMemberGroupsResultSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A collection of group IDs of which the user is a member.',
      }),
    ),
  },
  {
    ref: 'UserGetMemberGroupsResult',
    description: 'Server response for GetMemberGroups API call.',
  },
)

export type UserGetMemberGroupsResult = Static<typeof UserGetMemberGroupsResultSchema>

export const UserListResultSchema = Type.Object(
  {
    'odata.nextLink': Type.Optional(
      Type.String({ description: 'The URL to get the next set of results.' }),
    ),
    value: Type.Optional(Type.Array(UserSchema, { description: 'the list of users.' })),
  },
  { ref: 'UserListResult', description: 'Server response for Get tenant users API call.' },
)

export type UserListResult = Static<typeof UserListResultSchema>

export const UserUpdateParametersSchema = UserBaseSchema

export type UserUpdateParameters = Static<typeof UserUpdateParametersSchema>

export const ApiVersionParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TenantIDInPathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TopParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 999,
          () => 'must be <= 999',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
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
    'application/json': { schema: resolver(toStandardSchemaV1(AddOwnerParametersSchema)) },
    'text/json': { schema: resolver(toStandardSchemaV1(AddOwnerParametersSchema)) },
  },
  description:
    'The URL of the owner object, such as https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd.',
  required: true,
}
