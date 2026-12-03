import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DirectoryObjectSchema = v.pipe(
  v.pipe(
    v.looseObject({
      deletionTimestamp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time at which the directory object was deleted.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      objectId: v.optional(
        v.pipe(v.string(), v.description('The object ID.'), v.metadata({ readOnly: true })),
      ),
      objectType: v.pipe(v.string(), v.description('The object type.')),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['deletionTimestamp', 'objectId', 'objectType'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Represents an Azure Active Directory object.'),
)

export type DirectoryObject = v.InferOutput<typeof DirectoryObjectSchema>

export const ADGroupSchema = v.pipe(
  DirectoryObjectSchema,
  v.description('Active Directory group information.'),
)

export type ADGroup = v.InferOutput<typeof ADGroupSchema>

export const AddOwnerParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      url: v.pipe(
        v.string(),
        v.description(
          'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['url'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Request parameters for adding a owner to an application.'),
)

export type AddOwnerParameters = v.InferOutput<typeof AddOwnerParametersSchema>

export const AppRoleSchema = v.partial(
  v.object({
    allowedMemberTypes: v.pipe(
      v.array(v.string()),
      v.description(
        "Specifies whether this app role definition can be assigned to users and groups by setting to 'User', or to other applications (that are accessing this application in daemon service scenarios) by setting to 'Application', or to both. ",
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'Permission help text that appears in the admin app assignment and consent experiences.',
      ),
    ),
    displayName: v.pipe(
      v.string(),
      v.description(
        'Display name for the permission that appears in the admin consent and app assignment experiences.',
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique role identifier inside the appRoles collection.')),
    isEnabled: v.pipe(
      v.boolean(),
      v.description(
        'When creating or updating a role definition, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed.',
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Specifies the value of the roles claim that the application should expect in the authentication and access tokens.',
      ),
    ),
  }),
)

export type AppRole = v.InferOutput<typeof AppRoleSchema>

export const AppRoleAssignmentSchema = v.pipe(
  DirectoryObjectSchema,
  v.description('AppRoleAssignment information.'),
)

export type AppRoleAssignment = v.InferOutput<typeof AppRoleAssignmentSchema>

export const AppRoleAssignmentListResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.nextLink': v.pipe(
        v.string(),
        v.description('The URL to get the next set of results.'),
      ),
      value: v.pipe(
        v.array(AppRoleAssignmentSchema),
        v.description('A collection of AppRoleAssignment.'),
      ),
    }),
  ),
  v.description('AppRoleAssignment list operation result.'),
)

export type AppRoleAssignmentListResult = v.InferOutput<typeof AppRoleAssignmentListResultSchema>

export const GroupMembershipClaimsSchema = v.pipe(
  v.picklist(['None', 'SecurityGroup', 'All']),
  v.description(
    'Configures the groups claim issued in a user or OAuth 2.0 access token that the app expects.',
  ),
)

export type GroupMembershipClaims = v.InferOutput<typeof GroupMembershipClaimsSchema>

export const InformationalUrlSchema = v.pipe(
  v.partial(
    v.object({
      marketing: v.pipe(v.string(), v.description('The marketing URI')),
      privacy: v.pipe(v.string(), v.description('The privacy policy URI')),
      support: v.pipe(v.string(), v.description('The support URI')),
      termsOfService: v.pipe(v.string(), v.description('The terms of service URI')),
    }),
  ),
  v.description(
    'Represents a group of URIs that provide terms of service, marketing, support and privacy policy information about an application. The default value for each string is null.',
  ),
)

export type InformationalUrl = v.InferOutput<typeof InformationalUrlSchema>

export const KeyCredentialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        customKeyIdentifier: v.pipe(v.string(), v.description('Custom Key Identifier')),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('End date.'),
        ),
        keyId: v.pipe(v.string(), v.description('Key ID.')),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start date.'),
        ),
        type: v.pipe(
          v.string(),
          v.description("Type. Acceptable values are 'AsymmetricX509Cert' and 'Symmetric'."),
        ),
        usage: v.pipe(
          v.string(),
          v.description("Usage. Acceptable values are 'Verify' and 'Sign'."),
        ),
        value: v.pipe(v.string(), v.description('Key value.')),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'customKeyIdentifier',
            'endDate',
            'keyId',
            'startDate',
            'type',
            'usage',
            'value',
          ].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Active Directory Key Credential information.'),
)

export type KeyCredential = v.InferOutput<typeof KeyCredentialSchema>

export const OAuth2PermissionSchema = v.pipe(
  v.partial(
    v.object({
      adminConsentDescription: v.pipe(
        v.string(),
        v.description(
          'Permission help text that appears in the admin consent and app assignment experiences.',
        ),
      ),
      adminConsentDisplayName: v.pipe(
        v.string(),
        v.description(
          'Display name for the permission that appears in the admin consent and app assignment experiences.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique scope permission identifier inside the oauth2Permissions collection.',
        ),
      ),
      isEnabled: v.pipe(
        v.boolean(),
        v.description(
          'When creating or updating a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. ',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Specifies whether this scope permission can be consented to by an end user, or whether it is a tenant-wide permission that must be consented to by a Company Administrator. Possible values are "User" or "Admin".',
        ),
      ),
      userConsentDescription: v.pipe(
        v.string(),
        v.description('Permission help text that appears in the end user consent experience.'),
      ),
      userConsentDisplayName: v.pipe(
        v.string(),
        v.description(
          'Display name for the permission that appears in the end user consent experience.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the scope claim that the resource application should expect in the OAuth 2.0 access token.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents an OAuth 2.0 delegated permission scope. The specified OAuth 2.0 delegated permission scopes may be requested by client applications (through the requiredResourceAccess collection on the Application object) when calling a resource application. The oauth2Permissions property of the ServicePrincipal entity and of the Application entity is a collection of OAuth2Permission.',
  ),
)

export type OAuth2Permission = v.InferOutput<typeof OAuth2PermissionSchema>

export const OptionalClaimSchema = v.pipe(
  v.partial(
    v.object({
      additionalProperties: v.object({}),
      essential: v.pipe(v.boolean(), v.description('Is this a required claim.')),
      name: v.pipe(v.string(), v.description('Claim name.')),
      source: v.pipe(v.string(), v.description('Claim source.')),
    }),
  ),
  v.description('Specifying the claims to be included in a token.'),
)

export type OptionalClaim = v.InferOutput<typeof OptionalClaimSchema>

export const OptionalClaimsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.array(OptionalClaimSchema),
        v.description('Optional claims requested to be included in the access token.'),
      ),
      idToken: v.pipe(
        v.array(OptionalClaimSchema),
        v.description('Optional claims requested to be included in the id token.'),
      ),
      samlToken: v.pipe(
        v.array(OptionalClaimSchema),
        v.description('Optional claims requested to be included in the saml token.'),
      ),
    }),
  ),
  v.description('Specifying the claims to be included in the token.'),
)

export type OptionalClaims = v.InferOutput<typeof OptionalClaimsSchema>

export const PasswordCredentialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        customKeyIdentifier: v.pipe(v.string(), v.description('Custom Key Identifier')),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('End date.'),
        ),
        keyId: v.pipe(v.string(), v.description('Key ID.')),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start date.'),
        ),
        value: v.pipe(v.string(), v.description('Key value.')),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['customKeyIdentifier', 'endDate', 'keyId', 'startDate', 'value'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Active Directory Password Credential information.'),
)

export type PasswordCredential = v.InferOutput<typeof PasswordCredentialSchema>

export const PreAuthorizedApplicationExtensionSchema = v.pipe(
  v.partial(
    v.object({
      conditions: v.pipe(v.array(v.string()), v.description("The extension's conditions.")),
    }),
  ),
  v.description(
    'Representation of an app PreAuthorizedApplicationExtension required by a pre authorized client app.',
  ),
)

export type PreAuthorizedApplicationExtension = v.InferOutput<
  typeof PreAuthorizedApplicationExtensionSchema
>

export const PreAuthorizedApplicationPermissionSchema = v.pipe(
  v.partial(
    v.object({
      accessGrants: v.pipe(v.array(v.string()), v.description('The list of permissions.')),
      directAccessGrant: v.pipe(
        v.boolean(),
        v.description('Indicates whether the permission set is DirectAccess or impersonation.'),
      ),
    }),
  ),
  v.description('Contains information about the pre-authorized permissions.'),
)

export type PreAuthorizedApplicationPermission = v.InferOutput<
  typeof PreAuthorizedApplicationPermissionSchema
>

export const PreAuthorizedApplicationSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.pipe(v.string(), v.description('Represents the application id.')),
      extensions: v.pipe(
        v.array(PreAuthorizedApplicationExtensionSchema),
        v.description('Collection of extensions from the resource application.'),
      ),
      permissions: v.pipe(
        v.array(PreAuthorizedApplicationPermissionSchema),
        v.description(
          'Collection of required app permissions/entitlements from the resource application.',
        ),
      ),
    }),
  ),
  v.description('Contains information about pre authorized client application.'),
)

export type PreAuthorizedApplication = v.InferOutput<typeof PreAuthorizedApplicationSchema>

export const ResourceAccessSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for one of the OAuth2Permission or AppRole instances that the resource application exposes.',
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies whether the id property references an OAuth2Permission or an AppRole. Possible values are "scope" or "role".',
          ),
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['id', 'type'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description(
    'Specifies an OAuth 2.0 permission scope or an app role that an application requires. The resourceAccess property of the RequiredResourceAccess type is a collection of ResourceAccess.',
  ),
)

export type ResourceAccess = v.InferOutput<typeof ResourceAccessSchema>

export const RequiredResourceAccessSchema = v.pipe(
  v.pipe(
    v.looseObject({
      resourceAccess: v.pipe(
        v.array(ResourceAccessSchema),
        v.description(
          'The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource.',
        ),
      ),
      resourceAppId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application.',
          ),
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['resourceAccess', 'resourceAppId'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description(
    'Specifies the set of OAuth 2.0 permission scopes and app roles under the specified resource that an application requires access to. The specified OAuth 2.0 permission scopes may be requested by client applications (through the requiredResourceAccess collection) when calling a resource application. The requiredResourceAccess property of the Application entity is a collection of RequiredResourceAccess.',
  ),
)

export type RequiredResourceAccess = v.InferOutput<typeof RequiredResourceAccessSchema>

export const ApplicationSchema = v.pipe(
  DirectoryObjectSchema,
  v.description('Active Directory application information.'),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationBaseSchema = v.pipe(
  v.partial(
    v.object({
      allowGuestsSignIn: v.pipe(
        v.boolean(),
        v.description(
          'A property on the application to indicate if the application accepts other IDPs or not or partially accepts.',
        ),
      ),
      allowPassthroughUsers: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the application supports pass through users who have no presence in the resource tenant.',
        ),
      ),
      appLogoUrl: v.pipe(
        v.string(),
        v.description('The url for the application logo image stored in a CDN.'),
      ),
      appPermissions: v.pipe(v.array(v.string()), v.description('The application permissions.')),
      appRoles: v.pipe(
        v.array(AppRoleSchema),
        v.description(
          'The collection of application roles that an application may declare. These roles can be assigned to users, groups or service principals.',
        ),
      ),
      availableToOtherTenants: v.pipe(
        v.boolean(),
        v.description('Whether the application is available to other tenants.'),
      ),
      errorUrl: v.pipe(
        v.string(),
        v.description(
          'A URL provided by the author of the application to report errors when using the application.',
        ),
      ),
      groupMembershipClaims: GroupMembershipClaimsSchema,
      homepage: v.pipe(v.string(), v.description('The home page of the application.')),
      informationalUrls: InformationalUrlSchema,
      isDeviceOnlyAuthSupported: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether this application supports device authentication without a user. The default is false.',
        ),
      ),
      keyCredentials: v.pipe(
        v.array(KeyCredentialSchema),
        v.description('A collection of KeyCredential objects.'),
      ),
      knownClientApplications: v.pipe(
        v.array(v.string()),
        v.description(
          'Client applications that are tied to this resource application. Consent to any of the known client applications will result in implicit consent to the resource application through a combined consent dialog (showing the OAuth permission scopes required by the client and the resource).',
        ),
      ),
      logoutUrl: v.pipe(v.string(), v.description('the url of the logout page')),
      oauth2AllowImplicitFlow: v.pipe(
        v.boolean(),
        v.description('Whether to allow implicit grant flow for OAuth2'),
      ),
      oauth2AllowUrlPathMatching: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether during a token Request Azure AD will allow path matching of the redirect URI against the applications collection of replyURLs. The default is false.',
        ),
      ),
      oauth2Permissions: v.pipe(
        v.array(OAuth2PermissionSchema),
        v.description(
          'The collection of OAuth 2.0 permission scopes that the web API (resource) application exposes to client applications. These permission scopes may be granted to client applications during consent.',
        ),
      ),
      oauth2RequirePostResponse: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether, as part of OAuth 2.0 token requests, Azure AD will allow POST requests, as opposed to GET requests. The default is false, which specifies that only GET requests will be allowed.',
        ),
      ),
      optionalClaims: OptionalClaimsSchema,
      orgRestrictions: v.pipe(
        v.array(v.string()),
        v.description('A list of tenants allowed to access application.'),
      ),
      passwordCredentials: v.pipe(
        v.array(PasswordCredentialSchema),
        v.description('A collection of PasswordCredential objects'),
      ),
      preAuthorizedApplications: v.pipe(
        v.array(PreAuthorizedApplicationSchema),
        v.description('list of pre-authorized applications.'),
      ),
      publicClient: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether this application is a public client (such as an installed application running on a mobile device). Default is false.',
        ),
      ),
      publisherDomain: v.pipe(
        v.string(),
        v.description('Reliable domain which can be used to identify an application.'),
      ),
      replyUrls: v.pipe(
        v.array(v.string()),
        v.description('A collection of reply URLs for the application.'),
      ),
      requiredResourceAccess: v.pipe(
        v.array(RequiredResourceAccessSchema),
        v.description(
          'Specifies resources that this application requires access to and the set of OAuth permission scopes and application roles that it needs under each of those resources. This pre-configuration of required resource access drives the consent experience.',
        ),
      ),
      samlMetadataUrl: v.pipe(
        v.string(),
        v.description('The URL to the SAML metadata for the application.'),
      ),
      signInAudience: v.pipe(
        v.string(),
        v.description(
          'Audience for signing in to the application (AzureADMyOrganization, AzureADAllOrganizations, AzureADAndMicrosoftAccounts).',
        ),
      ),
      wwwHomepage: v.pipe(v.string(), v.description('The primary Web page.')),
    }),
  ),
  v.description('Active Directive Application common properties shared among GET, POST and PATCH'),
)

export type ApplicationBase = v.InferOutput<typeof ApplicationBaseSchema>

export const ApplicationCreateParametersSchema = v.pipe(
  ApplicationBaseSchema,
  v.description('Request parameters for creating a new application.'),
)

export type ApplicationCreateParameters = v.InferOutput<typeof ApplicationCreateParametersSchema>

export const ApplicationListResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.nextLink': v.pipe(
        v.string(),
        v.description('The URL to get the next set of results.'),
      ),
      value: v.pipe(v.array(ApplicationSchema), v.description('A collection of applications.')),
    }),
  ),
  v.description('Application list operation result.'),
)

export type ApplicationListResult = v.InferOutput<typeof ApplicationListResultSchema>

export const ApplicationUpdateParametersSchema = v.pipe(
  ApplicationBaseSchema,
  v.description('Request parameters for updating a new application.'),
)

export type ApplicationUpdateParameters = v.InferOutput<typeof ApplicationUpdateParametersSchema>

export const CheckGroupMembershipParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      groupId: v.pipe(v.string(), v.description('The object ID of the group to check.')),
      memberId: v.pipe(
        v.string(),
        v.description(
          'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['groupId', 'memberId'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Request parameters for IsMemberOf API call.'),
)

export type CheckGroupMembershipParameters = v.InferOutput<
  typeof CheckGroupMembershipParametersSchema
>

export const CheckGroupMembershipResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        value: v.pipe(
          v.boolean(),
          v.description(
            'True if the specified user, group, contact, or service principal has either direct or transitive membership in the specified group; otherwise, false.',
          ),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['value'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Server response for IsMemberOf API call'),
)

export type CheckGroupMembershipResult = v.InferOutput<typeof CheckGroupMembershipResultSchema>

export const DirectoryObjectListResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.nextLink': v.pipe(
        v.string(),
        v.description('The URL to get the next set of results.'),
      ),
      value: v.pipe(
        v.array(DirectoryObjectSchema),
        v.description('A collection of DirectoryObject.'),
      ),
    }),
  ),
  v.description('DirectoryObject list operation result.'),
)

export type DirectoryObjectListResult = v.InferOutput<typeof DirectoryObjectListResultSchema>

export const DomainSchema = v.pipe(
  v.pipe(
    v.looseObject({
      authenticationType: v.optional(
        v.pipe(
          v.string(),
          v.description('the type of the authentication into the domain.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      isDefault: v.optional(
        v.pipe(
          v.boolean(),
          v.description('if this is the default domain in the tenant.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      isVerified: v.optional(
        v.pipe(
          v.boolean(),
          v.description("if this domain's ownership is verified."),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.description('the domain name.')),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['authenticationType', 'isDefault', 'isVerified', 'name'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Active Directory Domain information.'),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const DomainListResultSchema = v.pipe(
  v.partial(
    v.object({ value: v.pipe(v.array(DomainSchema), v.description('the list of domains.')) }),
  ),
  v.description('Server response for Get tenant domains API call.'),
)

export type DomainListResult = v.InferOutput<typeof DomainListResultSchema>

export const ErrorMessageSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('Error message value.')) })),
  v.description('Active Directory error message.'),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const GetObjectsParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        includeDirectoryObjectReferences: v.pipe(
          v.boolean(),
          v.description('If true, also searches for object IDs in the partner tenant.'),
        ),
        objectIds: v.pipe(v.array(v.string()), v.description('The requested object IDs.')),
        types: v.pipe(v.array(v.string()), v.description('The requested object types.')),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['includeDirectoryObjectReferences', 'objectIds', 'types'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Request parameters for the GetObjectsByObjectIds API.'),
)

export type GetObjectsParameters = v.InferOutput<typeof GetObjectsParametersSchema>

export const OdataErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Error code.')),
      message: ErrorMessageSchema,
    }),
  ),
  v.description('Active Directory OData error information.'),
)

export type OdataError = v.InferOutput<typeof OdataErrorSchema>

export const GraphErrorSchema = v.pipe(
  v.partial(v.object({ 'odata.error': OdataErrorSchema })),
  v.description('Active Directory error information.'),
)

export type GraphError = v.InferOutput<typeof GraphErrorSchema>

export const GroupAddMemberParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      url: v.pipe(
        v.string(),
        v.description(
          'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['url'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Request parameters for adding a member to a group.'),
)

export type GroupAddMemberParameters = v.InferOutput<typeof GroupAddMemberParametersSchema>

export const GroupCreateParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      displayName: v.pipe(v.string(), v.description('Group display name')),
      mailEnabled: v.pipe(
        v.literal(false),
        v.description(
          'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
        ),
      ),
      mailNickname: v.pipe(v.string(), v.description('Mail nickname')),
      securityEnabled: v.pipe(
        v.literal(true),
        v.description(
          'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['displayName', 'mailEnabled', 'mailNickname', 'securityEnabled'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Request parameters for creating a new group.'),
)

export type GroupCreateParameters = v.InferOutput<typeof GroupCreateParametersSchema>

export const GroupGetMemberGroupsParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      securityEnabledOnly: v.pipe(
        v.boolean(),
        v.description(
          'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['securityEnabledOnly'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Request parameters for GetMemberGroups API call.'),
)

export type GroupGetMemberGroupsParameters = v.InferOutput<
  typeof GroupGetMemberGroupsParametersSchema
>

export const GroupGetMemberGroupsResultSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.array(v.string()),
        v.description('A collection of group IDs of which the group is a member.'),
      ),
    }),
  ),
  v.description('Server response for GetMemberGroups API call.'),
)

export type GroupGetMemberGroupsResult = v.InferOutput<typeof GroupGetMemberGroupsResultSchema>

export const GroupListResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.nextLink': v.pipe(
        v.string(),
        v.description('The URL to get the next set of results.'),
      ),
      value: v.pipe(
        v.array(ADGroupSchema),
        v.description('A collection of Active Directory groups.'),
      ),
    }),
  ),
  v.description('Server response for Get tenant groups API call'),
)

export type GroupListResult = v.InferOutput<typeof GroupListResultSchema>

export const KeyCredentialListResultSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.array(KeyCredentialSchema), v.description('A collection of KeyCredentials.')),
    }),
  ),
  v.description('KeyCredential list operation result.'),
)

export type KeyCredentialListResult = v.InferOutput<typeof KeyCredentialListResultSchema>

export const KeyCredentialsUpdateParametersSchema = v.pipe(
  v.object({
    value: v.pipe(v.array(KeyCredentialSchema), v.description('A collection of KeyCredentials.')),
  }),
  v.description('Request parameters for a KeyCredentials update operation'),
)

export type KeyCredentialsUpdateParameters = v.InferOutput<
  typeof KeyCredentialsUpdateParametersSchema
>

export const OAuth2PermissionGrantSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(
        v.string(),
        v.description(
          "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
        ),
      ),
      consentType: v.pipe(
        v.picklist(['AllPrincipals', 'Principal']),
        v.description(
          'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
        ),
      ),
      expiryTime: v.pipe(v.string(), v.description('Expiry time for TTL')),
      objectId: v.pipe(v.string(), v.description('The id of the permission grant')),
      'odata.type': v.pipe(
        v.string(),
        v.description('Microsoft.DirectoryServices.OAuth2PermissionGrant'),
      ),
      principalId: v.pipe(
        v.string(),
        v.description(
          'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
        ),
      ),
      resourceId: v.pipe(v.string(), v.description('Object Id of the resource you want to grant')),
      scope: v.pipe(
        v.string(),
        v.description(
          'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('Start time for TTL')),
    }),
  ),
  v.metadata({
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
  }),
)

export type OAuth2PermissionGrant = v.InferOutput<typeof OAuth2PermissionGrantSchema>

export const OAuth2PermissionGrantListResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.nextLink': v.pipe(
        v.string(),
        v.description('the URL to get the next set of results.'),
      ),
      value: v.pipe(
        v.array(OAuth2PermissionGrantSchema),
        v.description('the list of oauth2 permissions grants'),
      ),
    }),
  ),
  v.description('Server response for get oauth2 permissions grants'),
)

export type OAuth2PermissionGrantListResult = v.InferOutput<
  typeof OAuth2PermissionGrantListResultSchema
>

export const PasswordCredentialListResultSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.array(PasswordCredentialSchema),
        v.description('A collection of PasswordCredentials.'),
      ),
    }),
  ),
  v.description('PasswordCredential list operation result.'),
)

export type PasswordCredentialListResult = v.InferOutput<typeof PasswordCredentialListResultSchema>

export const PasswordCredentialsUpdateParametersSchema = v.pipe(
  v.object({
    value: v.pipe(
      v.array(PasswordCredentialSchema),
      v.description('A collection of PasswordCredentials.'),
    ),
  }),
  v.description('Request parameters for a PasswordCredentials update operation.'),
)

export type PasswordCredentialsUpdateParameters = v.InferOutput<
  typeof PasswordCredentialsUpdateParametersSchema
>

export const PasswordProfileSchema = v.pipe(
  v.pipe(
    v.looseObject({
      forceChangePasswordNextLogin: v.optional(
        v.pipe(v.boolean(), v.description('Whether to force a password change on next login.')),
      ),
      password: v.pipe(v.string(), v.description('Password')),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['forceChangePasswordNextLogin', 'password'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('The password profile associated with a user.'),
)

export type PasswordProfile = v.InferOutput<typeof PasswordProfileSchema>

export const ServicePrincipalSchema = v.pipe(
  DirectoryObjectSchema,
  v.description('Active Directory service principal information.'),
)

export type ServicePrincipal = v.InferOutput<typeof ServicePrincipalSchema>

export const ServicePrincipalBaseSchema = v.pipe(
  v.partial(
    v.object({
      accountEnabled: v.pipe(
        v.boolean(),
        v.description('whether or not the service principal account is enabled'),
      ),
      appRoleAssignmentRequired: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether an AppRoleAssignment to a user or group is required before Azure AD will issue a user or access token to the application.',
        ),
      ),
      keyCredentials: v.pipe(
        v.array(KeyCredentialSchema),
        v.description('The collection of key credentials associated with the service principal.'),
      ),
      passwordCredentials: v.pipe(
        v.array(PasswordCredentialSchema),
        v.description(
          'The collection of password credentials associated with the service principal.',
        ),
      ),
      servicePrincipalType: v.pipe(v.string(), v.description('the type of the service principal')),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional list of tags that you can apply to your service principals. Not nullable.',
        ),
      ),
    }),
  ),
  v.description(
    'Active Directory service principal common properties shared among GET, POST and PATCH',
  ),
)

export type ServicePrincipalBase = v.InferOutput<typeof ServicePrincipalBaseSchema>

export const ServicePrincipalCreateParametersSchema = v.pipe(
  ServicePrincipalBaseSchema,
  v.description('Request parameters for creating a new service principal.'),
)

export type ServicePrincipalCreateParameters = v.InferOutput<
  typeof ServicePrincipalCreateParametersSchema
>

export const ServicePrincipalListResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.nextLink': v.pipe(
        v.string(),
        v.description('the URL to get the next set of results.'),
      ),
      value: v.pipe(
        v.array(ServicePrincipalSchema),
        v.description('the list of service principals.'),
      ),
    }),
  ),
  v.description('Server response for get tenant service principals API call.'),
)

export type ServicePrincipalListResult = v.InferOutput<typeof ServicePrincipalListResultSchema>

export const ServicePrincipalObjectResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.metadata': v.pipe(v.string(), v.description('The URL representing edm equivalent.')),
      value: v.pipe(
        v.string(),
        v.description('The Object ID of the service principal with the specified application ID.'),
      ),
    }),
  ),
  v.description('Service Principal Object Result.'),
)

export type ServicePrincipalObjectResult = v.InferOutput<typeof ServicePrincipalObjectResultSchema>

export const ServicePrincipalUpdateParametersSchema = v.pipe(
  ServicePrincipalBaseSchema,
  v.description('Request parameters for update an existing service principal.'),
)

export type ServicePrincipalUpdateParameters = v.InferOutput<
  typeof ServicePrincipalUpdateParametersSchema
>

export const SignInNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        type: v.pipe(
          v.string(),
          v.description(
            "A string value that can be used to classify user sign-in types in your directory, such as 'emailAddress' or 'userName'.",
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            "The sign-in used by the local account. Must be unique across the company/tenant. For example, 'johnc@example.com'.",
          ),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['type', 'value'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description(
    'Contains information about a sign-in name of a local account user in an Azure Active Directory B2C tenant.',
  ),
)

export type SignInName = v.InferOutput<typeof SignInNameSchema>

export const UserSchema = v.pipe(
  DirectoryObjectSchema,
  v.description('Active Directory user information.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserBaseSchema = v.pipe(
  v.partial(
    v.looseObject({
      givenName: v.pipe(v.string(), v.description('The given name for the user.')),
      immutableId: v.pipe(
        v.string(),
        v.description(
          "This must be specified if you are using a federated domain for the user's userPrincipalName (UPN) property when creating a new user account. It is used to associate an on-premises Active Directory user account with their Azure AD user object.",
        ),
      ),
      surname: v.pipe(v.string(), v.description("The user's surname (family name or last name).")),
      usageLocation: v.pipe(
        v.string(),
        v.description(
          'A two letter country code (ISO standard 3166). Required for users that will be assigned licenses due to legal requirement to check for availability of services in countries. Examples include: "US", "JP", and "GB".',
        ),
      ),
      userType: v.pipe(
        v.picklist(['Member', 'Guest']),
        v.description(
          "A string value that can be used to classify user types in your directory, such as 'Member' and 'Guest'.",
        ),
      ),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['givenName', 'immutableId', 'surname', 'usageLocation', 'userType'].includes(key) ||
        v.safeParse(v.object({}), value).success,
    ),
  ),
)

export type UserBase = v.InferOutput<typeof UserBaseSchema>

export const UserCreateParametersSchema = v.pipe(
  UserBaseSchema,
  v.description('Request parameters for creating a new work or school account user.'),
)

export type UserCreateParameters = v.InferOutput<typeof UserCreateParametersSchema>

export const UserGetMemberGroupsParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      securityEnabledOnly: v.pipe(
        v.boolean(),
        v.description(
          'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['securityEnabledOnly'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
  v.description('Request parameters for GetMemberGroups API call.'),
)

export type UserGetMemberGroupsParameters = v.InferOutput<
  typeof UserGetMemberGroupsParametersSchema
>

export const UserGetMemberGroupsResultSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.array(v.string()),
        v.description('A collection of group IDs of which the user is a member.'),
      ),
    }),
  ),
  v.description('Server response for GetMemberGroups API call.'),
)

export type UserGetMemberGroupsResult = v.InferOutput<typeof UserGetMemberGroupsResultSchema>

export const UserListResultSchema = v.pipe(
  v.partial(
    v.object({
      'odata.nextLink': v.pipe(
        v.string(),
        v.description('The URL to get the next set of results.'),
      ),
      value: v.pipe(v.array(UserSchema), v.description('the list of users.')),
    }),
  ),
  v.description('Server response for Get tenant users API call.'),
)

export type UserListResult = v.InferOutput<typeof UserListResultSchema>

export const UserUpdateParametersSchema = v.pipe(
  UserBaseSchema,
  v.description('Request parameters for updating an existing work or school account user.'),
)

export type UserUpdateParameters = v.InferOutput<typeof UserUpdateParametersSchema>

export const ApiVersionParameterParamsSchema = v.string()
export const TenantIDInPathParamsSchema = v.string()
export const TopParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(999),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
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
    'application/json': { schema: AddOwnerParametersSchema },
    'text/json': { schema: AddOwnerParametersSchema },
  },
  description:
    'The URL of the owner object, such as https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd.',
  required: true,
}

export const getTenantIDApplicationsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ $filter: v.optional(v.string()), 'api-version': v.string() }),
  response: ApplicationListResultSchema,
})

export const postTenantIDApplicationsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: ApplicationCreateParametersSchema,
  response: ApplicationSchema,
})

export const getTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: ApplicationSchema,
})

export const deleteTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const patchTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: ApplicationUpdateParametersSchema,
})

export const postTenantIDApplicationsApplicationObjectIdLinksOwnersHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: AddOwnerParametersSchema,
})

export const deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdHandler =
  defineHandler({
    param: v.object({
      applicationObjectId: v.string(),
      ownerObjectId: v.string(),
      tenantID: v.string(),
    }),
    query: v.object({ 'api-version': v.string() }),
  })

export const getTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: KeyCredentialListResultSchema,
})

export const patchTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: KeyCredentialsUpdateParametersSchema,
})

export const getTenantIDApplicationsApplicationObjectIdOwnersHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: PasswordCredentialListResultSchema,
})

export const patchTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler = defineHandler(
  {
    param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
    query: v.object({ 'api-version': v.string() }),
    json: PasswordCredentialsUpdateParametersSchema,
  },
)

export const getTenantIDDeletedApplicationsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ $filter: v.optional(v.string()), 'api-version': v.string() }),
  response: ApplicationListResultSchema,
})

export const deleteTenantIDDeletedApplicationsApplicationObjectIdHandler = defineHandler({
  param: v.object({ applicationObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const postTenantIDDeletedApplicationsObjectIdRestoreHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: ApplicationSchema,
})

export const getTenantIDDomainsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ $filter: v.optional(v.string()), 'api-version': v.string() }),
  response: DomainListResultSchema,
})

export const getTenantIDDomainsDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: DomainSchema,
})

export const postTenantIDGetObjectsByObjectIdsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: GetObjectsParametersSchema,
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDGroupsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ $filter: v.optional(v.string()), 'api-version': v.string() }),
  response: GroupListResultSchema,
})

export const postTenantIDGroupsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: GroupCreateParametersSchema,
  response: ADGroupSchema,
})

export const postTenantIDGroupsGroupObjectIdLinksMembersHandler = defineHandler({
  param: v.object({ groupObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: GroupAddMemberParametersSchema,
})

export const deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdHandler = defineHandler({
  param: v.object({ groupObjectId: v.string(), memberObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const getTenantIDGroupsObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: ADGroupSchema,
})

export const deleteTenantIDGroupsObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const postTenantIDGroupsObjectIdLinksOwnersHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: AddOwnerParametersSchema,
})

export const deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.string(), ownerObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const postTenantIDGroupsObjectIdGetMemberGroupsHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: GroupGetMemberGroupsParametersSchema,
  response: GroupGetMemberGroupsResultSchema,
})

export const getTenantIDGroupsObjectIdMembersHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDGroupsObjectIdOwnersHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: DirectoryObjectListResultSchema,
})

export const postTenantIDIsMemberOfHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: CheckGroupMembershipParametersSchema,
  response: CheckGroupMembershipResultSchema,
})

export const getTenantIDMeHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: UserSchema,
})

export const getTenantIDMeOwnedObjectsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDOauth2PermissionGrantsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ $filter: v.optional(v.string()), 'api-version': v.string() }),
  response: OAuth2PermissionGrantListResultSchema,
})

export const postTenantIDOauth2PermissionGrantsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: OAuth2PermissionGrantSchema,
  response: OAuth2PermissionGrantSchema,
})

export const deleteTenantIDOauth2PermissionGrantsObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const getTenantIDServicePrincipalsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ $filter: v.optional(v.string()), 'api-version': v.string() }),
  response: ServicePrincipalListResultSchema,
})

export const postTenantIDServicePrincipalsHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: ServicePrincipalCreateParametersSchema,
  response: ServicePrincipalSchema,
})

export const getTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: ServicePrincipalSchema,
})

export const deleteTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const patchTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: ServicePrincipalUpdateParametersSchema,
})

export const postTenantIDServicePrincipalsObjectIdLinksOwnersHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: AddOwnerParametersSchema,
})

export const deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdHandler = defineHandler(
  {
    param: v.object({ objectId: v.string(), ownerObjectId: v.string(), tenantID: v.string() }),
    query: v.object({ 'api-version': v.string() }),
  },
)

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignedToHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: AppRoleAssignmentListResultSchema,
})

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: AppRoleAssignmentListResultSchema,
})

export const getTenantIDServicePrincipalsObjectIdKeyCredentialsHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: KeyCredentialListResultSchema,
})

export const patchTenantIDServicePrincipalsObjectIdKeyCredentialsHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: KeyCredentialsUpdateParametersSchema,
})

export const getTenantIDServicePrincipalsObjectIdOwnersHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: PasswordCredentialListResultSchema,
})

export const patchTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: PasswordCredentialsUpdateParametersSchema,
})

export const getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdHandler = defineHandler({
  param: v.object({ tenantID: v.string(), applicationID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: ServicePrincipalObjectResultSchema,
})

export const getTenantIDUsersHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({
    $filter: v.optional(v.string()),
    $expand: v.optional(v.string()),
    $top: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(999),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    'api-version': v.string(),
  }),
  response: UserListResultSchema,
})

export const postTenantIDUsersHandler = defineHandler({
  param: v.object({ tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: UserCreateParametersSchema,
  response: UserSchema,
})

export const postTenantIDUsersObjectIdGetMemberGroupsHandler = defineHandler({
  param: v.object({ objectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: UserGetMemberGroupsParametersSchema,
  response: UserGetMemberGroupsResultSchema,
})

export const getTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: v.object({ upnOrObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  response: UserSchema,
})

export const deleteTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: v.object({ upnOrObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
})

export const patchTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: v.object({ upnOrObjectId: v.string(), tenantID: v.string() }),
  query: v.object({ 'api-version': v.string() }),
  json: UserUpdateParametersSchema,
})
