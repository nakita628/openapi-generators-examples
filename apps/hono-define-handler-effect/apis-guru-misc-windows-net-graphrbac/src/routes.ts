import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DirectoryObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    deletionTimestamp: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time at which the directory object was deleted.',
        readOnly: true,
      }),
    ),
    objectId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The object ID.', readOnly: true }),
    ),
    objectType: Schema.String.annotate({ description: 'The object type.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['deletionTimestamp', 'objectId', 'objectType'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Represents an Azure Active Directory object.' })

export type DirectoryObject = Schema.Schema.Type<typeof DirectoryObjectSchema>

export const ADGroupSchema = DirectoryObjectSchema.annotate({
  description: 'Active Directory group information.',
})

export type ADGroup = Schema.Schema.Type<typeof ADGroupSchema>

export const AddOwnerParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.annotate({
      description:
        'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['url'].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Request parameters for adding a owner to an application.' })

export type AddOwnerParameters = Schema.Schema.Type<typeof AddOwnerParametersSchema>

export const AppRoleSchema = Schema.Struct({
  allowedMemberTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specifies whether this app role definition can be assigned to users and groups by setting to 'User', or to other applications (that are accessing this application in daemon service scenarios) by setting to 'Application', or to both. ",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Permission help text that appears in the admin app assignment and consent experiences.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name for the permission that appears in the admin consent and app assignment experiences.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique role identifier inside the appRoles collection.',
    }),
  ),
  isEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When creating or updating a role definition, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the value of the roles claim that the application should expect in the authentication and access tokens.',
    }),
  ),
})

export type AppRole = Schema.Schema.Type<typeof AppRoleSchema>

export const AppRoleAssignmentSchema = DirectoryObjectSchema.annotate({
  description: 'AppRoleAssignment information.',
})

export type AppRoleAssignment = Schema.Schema.Type<typeof AppRoleAssignmentSchema>

export const AppRoleAssignmentListResultSchema = Schema.Struct({
  'odata.nextLink': Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to get the next set of results.' }),
  ),
  value: Schema.optionalKey(
    Schema.Array(AppRoleAssignmentSchema).annotate({
      description: 'A collection of AppRoleAssignment.',
    }),
  ),
}).annotate({ description: 'AppRoleAssignment list operation result.' })

export type AppRoleAssignmentListResult = Schema.Schema.Type<
  typeof AppRoleAssignmentListResultSchema
>

export const GroupMembershipClaimsSchema = Schema.Literals([
  'None',
  'SecurityGroup',
  'All',
]).annotate({
  description:
    'Configures the groups claim issued in a user or OAuth 2.0 access token that the app expects.',
})

export type GroupMembershipClaims = Schema.Schema.Type<typeof GroupMembershipClaimsSchema>

export const InformationalUrlSchema = Schema.Struct({
  marketing: Schema.optionalKey(Schema.String.annotate({ description: 'The marketing URI' })),
  privacy: Schema.optionalKey(Schema.String.annotate({ description: 'The privacy policy URI' })),
  support: Schema.optionalKey(Schema.String.annotate({ description: 'The support URI' })),
  termsOfService: Schema.optionalKey(
    Schema.String.annotate({ description: 'The terms of service URI' }),
  ),
}).annotate({
  description:
    'Represents a group of URIs that provide terms of service, marketing, support and privacy policy information about an application. The default value for each string is null.',
})

export type InformationalUrl = Schema.Schema.Type<typeof InformationalUrlSchema>

export const KeyCredentialSchema = Schema.StructWithRest(
  Schema.Struct({
    customKeyIdentifier: Schema.optionalKey(
      Schema.String.annotate({ description: 'Custom Key Identifier' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'End date.' }),
    ),
    keyId: Schema.optionalKey(Schema.String.annotate({ description: 'Key ID.' })),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Start date.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "Type. Acceptable values are 'AsymmetricX509Cert' and 'Symmetric'.",
      }),
    ),
    usage: Schema.optionalKey(
      Schema.String.annotate({ description: "Usage. Acceptable values are 'Verify' and 'Sign'." }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'Key value.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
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
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Active Directory Key Credential information.' })

export type KeyCredential = Schema.Schema.Type<typeof KeyCredentialSchema>

export const OAuth2PermissionSchema = Schema.Struct({
  adminConsentDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Permission help text that appears in the admin consent and app assignment experiences.',
    }),
  ),
  adminConsentDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name for the permission that appears in the admin consent and app assignment experiences.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique scope permission identifier inside the oauth2Permissions collection.',
    }),
  ),
  isEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When creating or updating a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. ',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies whether this scope permission can be consented to by an end user, or whether it is a tenant-wide permission that must be consented to by a Company Administrator. Possible values are "User" or "Admin".',
    }),
  ),
  userConsentDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Permission help text that appears in the end user consent experience.',
    }),
  ),
  userConsentDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name for the permission that appears in the end user consent experience.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the scope claim that the resource application should expect in the OAuth 2.0 access token.',
    }),
  ),
}).annotate({
  description:
    'Represents an OAuth 2.0 delegated permission scope. The specified OAuth 2.0 delegated permission scopes may be requested by client applications (through the requiredResourceAccess collection on the Application object) when calling a resource application. The oauth2Permissions property of the ServicePrincipal entity and of the Application entity is a collection of OAuth2Permission.',
})

export type OAuth2Permission = Schema.Schema.Type<typeof OAuth2PermissionSchema>

export const OptionalClaimSchema = Schema.Struct({
  additionalProperties: Schema.optionalKey(Schema.Struct({})),
  essential: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is this a required claim.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Claim name.' })),
  source: Schema.optionalKey(Schema.String.annotate({ description: 'Claim source.' })),
}).annotate({ description: 'Specifying the claims to be included in a token.' })

export type OptionalClaim = Schema.Schema.Type<typeof OptionalClaimSchema>

export const OptionalClaimsSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.Array(OptionalClaimSchema).annotate({
      description: 'Optional claims requested to be included in the access token.',
    }),
  ),
  idToken: Schema.optionalKey(
    Schema.Array(OptionalClaimSchema).annotate({
      description: 'Optional claims requested to be included in the id token.',
    }),
  ),
  samlToken: Schema.optionalKey(
    Schema.Array(OptionalClaimSchema).annotate({
      description: 'Optional claims requested to be included in the saml token.',
    }),
  ),
}).annotate({ description: 'Specifying the claims to be included in the token.' })

export type OptionalClaims = Schema.Schema.Type<typeof OptionalClaimsSchema>

export const PasswordCredentialSchema = Schema.StructWithRest(
  Schema.Struct({
    customKeyIdentifier: Schema.optionalKey(
      Schema.String.annotate({ description: 'Custom Key Identifier' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'End date.' }),
    ),
    keyId: Schema.optionalKey(Schema.String.annotate({ description: 'Key ID.' })),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Start date.' }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'Key value.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['customKeyIdentifier', 'endDate', 'keyId', 'startDate', 'value'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Active Directory Password Credential information.' })

export type PasswordCredential = Schema.Schema.Type<typeof PasswordCredentialSchema>

export const PreAuthorizedApplicationExtensionSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "The extension's conditions." }),
  ),
}).annotate({
  description:
    'Representation of an app PreAuthorizedApplicationExtension required by a pre authorized client app.',
})

export type PreAuthorizedApplicationExtension = Schema.Schema.Type<
  typeof PreAuthorizedApplicationExtensionSchema
>

export const PreAuthorizedApplicationPermissionSchema = Schema.Struct({
  accessGrants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of permissions.' }),
  ),
  directAccessGrant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the permission set is DirectAccess or impersonation.',
    }),
  ),
}).annotate({ description: 'Contains information about the pre-authorized permissions.' })

export type PreAuthorizedApplicationPermission = Schema.Schema.Type<
  typeof PreAuthorizedApplicationPermissionSchema
>

export const PreAuthorizedApplicationSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents the application id.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(PreAuthorizedApplicationExtensionSchema).annotate({
      description: 'Collection of extensions from the resource application.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(PreAuthorizedApplicationPermissionSchema).annotate({
      description:
        'Collection of required app permissions/entitlements from the resource application.',
    }),
  ),
}).annotate({ description: 'Contains information about pre authorized client application.' })

export type PreAuthorizedApplication = Schema.Schema.Type<typeof PreAuthorizedApplicationSchema>

export const ResourceAccessSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'The unique identifier for one of the OAuth2Permission or AppRole instances that the resource application exposes.',
    }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies whether the id property references an OAuth2Permission or an AppRole. Possible values are "scope" or "role".',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'type'].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Specifies an OAuth 2.0 permission scope or an app role that an application requires. The resourceAccess property of the RequiredResourceAccess type is a collection of ResourceAccess.',
  })

export type ResourceAccess = Schema.Schema.Type<typeof ResourceAccessSchema>

export const RequiredResourceAccessSchema = Schema.StructWithRest(
  Schema.Struct({
    resourceAccess: Schema.Array(ResourceAccessSchema).annotate({
      description:
        'The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource.',
    }),
    resourceAppId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['resourceAccess', 'resourceAppId'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Specifies the set of OAuth 2.0 permission scopes and app roles under the specified resource that an application requires access to. The specified OAuth 2.0 permission scopes may be requested by client applications (through the requiredResourceAccess collection) when calling a resource application. The requiredResourceAccess property of the Application entity is a collection of RequiredResourceAccess.',
  })

export type RequiredResourceAccess = Schema.Schema.Type<typeof RequiredResourceAccessSchema>

export const ApplicationSchema = DirectoryObjectSchema.annotate({
  description: 'Active Directory application information.',
})

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationBaseSchema = Schema.Struct({
  allowGuestsSignIn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A property on the application to indicate if the application accepts other IDPs or not or partially accepts.',
    }),
  ),
  allowPassthroughUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the application supports pass through users who have no presence in the resource tenant.',
    }),
  ),
  appLogoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url for the application logo image stored in a CDN.',
    }),
  ),
  appPermissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The application permissions.' }),
  ),
  appRoles: Schema.optionalKey(
    Schema.Array(AppRoleSchema).annotate({
      description:
        'The collection of application roles that an application may declare. These roles can be assigned to users, groups or service principals.',
    }),
  ),
  availableToOtherTenants: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the application is available to other tenants.',
    }),
  ),
  errorUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL provided by the author of the application to report errors when using the application.',
    }),
  ),
  groupMembershipClaims: Schema.optionalKey(GroupMembershipClaimsSchema),
  homepage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The home page of the application.' }),
  ),
  informationalUrls: Schema.optionalKey(InformationalUrlSchema),
  isDeviceOnlyAuthSupported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether this application supports device authentication without a user. The default is false.',
    }),
  ),
  keyCredentials: Schema.optionalKey(
    Schema.Array(KeyCredentialSchema).annotate({
      description: 'A collection of KeyCredential objects.',
    }),
  ),
  knownClientApplications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Client applications that are tied to this resource application. Consent to any of the known client applications will result in implicit consent to the resource application through a combined consent dialog (showing the OAuth permission scopes required by the client and the resource).',
    }),
  ),
  logoutUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'the url of the logout page' }),
  ),
  oauth2AllowImplicitFlow: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to allow implicit grant flow for OAuth2' }),
  ),
  oauth2AllowUrlPathMatching: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether during a token Request Azure AD will allow path matching of the redirect URI against the applications collection of replyURLs. The default is false.',
    }),
  ),
  oauth2Permissions: Schema.optionalKey(
    Schema.Array(OAuth2PermissionSchema).annotate({
      description:
        'The collection of OAuth 2.0 permission scopes that the web API (resource) application exposes to client applications. These permission scopes may be granted to client applications during consent.',
    }),
  ),
  oauth2RequirePostResponse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether, as part of OAuth 2.0 token requests, Azure AD will allow POST requests, as opposed to GET requests. The default is false, which specifies that only GET requests will be allowed.',
    }),
  ),
  optionalClaims: Schema.optionalKey(OptionalClaimsSchema),
  orgRestrictions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tenants allowed to access application.',
    }),
  ),
  passwordCredentials: Schema.optionalKey(
    Schema.Array(PasswordCredentialSchema).annotate({
      description: 'A collection of PasswordCredential objects',
    }),
  ),
  preAuthorizedApplications: Schema.optionalKey(
    Schema.Array(PreAuthorizedApplicationSchema).annotate({
      description: 'list of pre-authorized applications.',
    }),
  ),
  publicClient: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether this application is a public client (such as an installed application running on a mobile device). Default is false.',
    }),
  ),
  publisherDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reliable domain which can be used to identify an application.',
    }),
  ),
  replyUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of reply URLs for the application.',
    }),
  ),
  requiredResourceAccess: Schema.optionalKey(
    Schema.Array(RequiredResourceAccessSchema).annotate({
      description:
        'Specifies resources that this application requires access to and the set of OAuth permission scopes and application roles that it needs under each of those resources. This pre-configuration of required resource access drives the consent experience.',
    }),
  ),
  samlMetadataUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to the SAML metadata for the application.' }),
  ),
  signInAudience: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Audience for signing in to the application (AzureADMyOrganization, AzureADAllOrganizations, AzureADAndMicrosoftAccounts).',
    }),
  ),
  wwwHomepage: Schema.optionalKey(Schema.String.annotate({ description: 'The primary Web page.' })),
}).annotate({
  description: 'Active Directive Application common properties shared among GET, POST and PATCH',
})

export type ApplicationBase = Schema.Schema.Type<typeof ApplicationBaseSchema>

export const ApplicationCreateParametersSchema = ApplicationBaseSchema.annotate({
  description: 'Request parameters for creating a new application.',
})

export type ApplicationCreateParameters = Schema.Schema.Type<
  typeof ApplicationCreateParametersSchema
>

export const ApplicationListResultSchema = Schema.Struct({
  'odata.nextLink': Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to get the next set of results.' }),
  ),
  value: Schema.optionalKey(
    Schema.Array(ApplicationSchema).annotate({ description: 'A collection of applications.' }),
  ),
}).annotate({ description: 'Application list operation result.' })

export type ApplicationListResult = Schema.Schema.Type<typeof ApplicationListResultSchema>

export const ApplicationUpdateParametersSchema = ApplicationBaseSchema.annotate({
  description: 'Request parameters for updating a new application.',
})

export type ApplicationUpdateParameters = Schema.Schema.Type<
  typeof ApplicationUpdateParametersSchema
>

export const CheckGroupMembershipParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    groupId: Schema.String.annotate({ description: 'The object ID of the group to check.' }),
    memberId: Schema.String.annotate({
      description:
        'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['groupId', 'memberId'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Request parameters for IsMemberOf API call.' })

export type CheckGroupMembershipParameters = Schema.Schema.Type<
  typeof CheckGroupMembershipParametersSchema
>

export const CheckGroupMembershipResultSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if the specified user, group, contact, or service principal has either direct or transitive membership in the specified group; otherwise, false.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['value'].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Server response for IsMemberOf API call' })

export type CheckGroupMembershipResult = Schema.Schema.Type<typeof CheckGroupMembershipResultSchema>

export const DirectoryObjectListResultSchema = Schema.Struct({
  'odata.nextLink': Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to get the next set of results.' }),
  ),
  value: Schema.optionalKey(
    Schema.Array(DirectoryObjectSchema).annotate({
      description: 'A collection of DirectoryObject.',
    }),
  ),
}).annotate({ description: 'DirectoryObject list operation result.' })

export type DirectoryObjectListResult = Schema.Schema.Type<typeof DirectoryObjectListResultSchema>

export const DomainSchema = Schema.StructWithRest(
  Schema.Struct({
    authenticationType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the type of the authentication into the domain.',
        readOnly: true,
      }),
    ),
    isDefault: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'if this is the default domain in the tenant.',
        readOnly: true,
      }),
    ),
    isVerified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "if this domain's ownership is verified.",
        readOnly: true,
      }),
    ),
    name: Schema.String.annotate({ description: 'the domain name.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['authenticationType', 'isDefault', 'isVerified', 'name'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Active Directory Domain information.' })

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const DomainListResultSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Array(DomainSchema).annotate({ description: 'the list of domains.' }),
  ),
}).annotate({ description: 'Server response for Get tenant domains API call.' })

export type DomainListResult = Schema.Schema.Type<typeof DomainListResultSchema>

export const ErrorMessageSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Error message value.' })),
}).annotate({ description: 'Active Directory error message.' })

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const GetObjectsParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    includeDirectoryObjectReferences: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, also searches for object IDs in the partner tenant.',
      }),
    ),
    objectIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'The requested object IDs.' }),
    ),
    types: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'The requested object types.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['includeDirectoryObjectReferences', 'objectIds', 'types'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Request parameters for the GetObjectsByObjectIds API.' })

export type GetObjectsParameters = Schema.Schema.Type<typeof GetObjectsParametersSchema>

export const OdataErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'Error code.' })),
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({ description: 'Active Directory OData error information.' })

export type OdataError = Schema.Schema.Type<typeof OdataErrorSchema>

export const GraphErrorSchema = Schema.Struct({
  'odata.error': Schema.optionalKey(OdataErrorSchema),
}).annotate({ description: 'Active Directory error information.' })

export type GraphError = Schema.Schema.Type<typeof GraphErrorSchema>

export const GroupAddMemberParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.annotate({
      description:
        'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['url'].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Request parameters for adding a member to a group.' })

export type GroupAddMemberParameters = Schema.Schema.Type<typeof GroupAddMemberParametersSchema>

export const GroupCreateParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.String.annotate({ description: 'Group display name' }),
    mailEnabled: Schema.Literal(false).annotate({
      description:
        'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
    }),
    mailNickname: Schema.String.annotate({ description: 'Mail nickname' }),
    securityEnabled: Schema.Literal(true).annotate({
      description:
        'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['displayName', 'mailEnabled', 'mailNickname', 'securityEnabled'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Request parameters for creating a new group.' })

export type GroupCreateParameters = Schema.Schema.Type<typeof GroupCreateParametersSchema>

export const GroupGetMemberGroupsParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    securityEnabledOnly: Schema.Boolean.annotate({
      description:
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['securityEnabledOnly'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Request parameters for GetMemberGroups API call.' })

export type GroupGetMemberGroupsParameters = Schema.Schema.Type<
  typeof GroupGetMemberGroupsParametersSchema
>

export const GroupGetMemberGroupsResultSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of group IDs of which the group is a member.',
    }),
  ),
}).annotate({ description: 'Server response for GetMemberGroups API call.' })

export type GroupGetMemberGroupsResult = Schema.Schema.Type<typeof GroupGetMemberGroupsResultSchema>

export const GroupListResultSchema = Schema.Struct({
  'odata.nextLink': Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to get the next set of results.' }),
  ),
  value: Schema.optionalKey(
    Schema.Array(ADGroupSchema).annotate({
      description: 'A collection of Active Directory groups.',
    }),
  ),
}).annotate({ description: 'Server response for Get tenant groups API call' })

export type GroupListResult = Schema.Schema.Type<typeof GroupListResultSchema>

export const KeyCredentialListResultSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Array(KeyCredentialSchema).annotate({ description: 'A collection of KeyCredentials.' }),
  ),
}).annotate({ description: 'KeyCredential list operation result.' })

export type KeyCredentialListResult = Schema.Schema.Type<typeof KeyCredentialListResultSchema>

export const KeyCredentialsUpdateParametersSchema = Schema.Struct({
  value: Schema.Array(KeyCredentialSchema).annotate({
    description: 'A collection of KeyCredentials.',
  }),
}).annotate({ description: 'Request parameters for a KeyCredentials update operation' })

export type KeyCredentialsUpdateParameters = Schema.Schema.Type<
  typeof KeyCredentialsUpdateParametersSchema
>

export const OAuth2PermissionGrantSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
    }),
  ),
  consentType: Schema.optionalKey(
    Schema.Literals(['AllPrincipals', 'Principal']).annotate({
      description:
        'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
    }),
  ),
  expiryTime: Schema.optionalKey(Schema.String.annotate({ description: 'Expiry time for TTL' })),
  objectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the permission grant' }),
  ),
  'odata.type': Schema.optionalKey(
    Schema.String.annotate({ description: 'Microsoft.DirectoryServices.OAuth2PermissionGrant' }),
  ),
  principalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Object Id of the resource you want to grant' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
    }),
  ),
  startTime: Schema.optionalKey(Schema.String.annotate({ description: 'Start time for TTL' })),
}).annotate({
  jsonSchemaExamples: [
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
})

export type OAuth2PermissionGrant = Schema.Schema.Type<typeof OAuth2PermissionGrantSchema>

export const OAuth2PermissionGrantListResultSchema = Schema.Struct({
  'odata.nextLink': Schema.optionalKey(
    Schema.String.annotate({ description: 'the URL to get the next set of results.' }),
  ),
  value: Schema.optionalKey(
    Schema.Array(OAuth2PermissionGrantSchema).annotate({
      description: 'the list of oauth2 permissions grants',
    }),
  ),
}).annotate({ description: 'Server response for get oauth2 permissions grants' })

export type OAuth2PermissionGrantListResult = Schema.Schema.Type<
  typeof OAuth2PermissionGrantListResultSchema
>

export const PasswordCredentialListResultSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Array(PasswordCredentialSchema).annotate({
      description: 'A collection of PasswordCredentials.',
    }),
  ),
}).annotate({ description: 'PasswordCredential list operation result.' })

export type PasswordCredentialListResult = Schema.Schema.Type<
  typeof PasswordCredentialListResultSchema
>

export const PasswordCredentialsUpdateParametersSchema = Schema.Struct({
  value: Schema.Array(PasswordCredentialSchema).annotate({
    description: 'A collection of PasswordCredentials.',
  }),
}).annotate({ description: 'Request parameters for a PasswordCredentials update operation.' })

export type PasswordCredentialsUpdateParameters = Schema.Schema.Type<
  typeof PasswordCredentialsUpdateParametersSchema
>

export const PasswordProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    forceChangePasswordNextLogin: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether to force a password change on next login.' }),
    ),
    password: Schema.String.annotate({ description: 'Password' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['forceChangePasswordNextLogin', 'password'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'The password profile associated with a user.' })

export type PasswordProfile = Schema.Schema.Type<typeof PasswordProfileSchema>

export const ServicePrincipalSchema = DirectoryObjectSchema.annotate({
  description: 'Active Directory service principal information.',
})

export type ServicePrincipal = Schema.Schema.Type<typeof ServicePrincipalSchema>

export const ServicePrincipalBaseSchema = Schema.Struct({
  accountEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether or not the service principal account is enabled',
    }),
  ),
  appRoleAssignmentRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether an AppRoleAssignment to a user or group is required before Azure AD will issue a user or access token to the application.',
    }),
  ),
  keyCredentials: Schema.optionalKey(
    Schema.Array(KeyCredentialSchema).annotate({
      description: 'The collection of key credentials associated with the service principal.',
    }),
  ),
  passwordCredentials: Schema.optionalKey(
    Schema.Array(PasswordCredentialSchema).annotate({
      description: 'The collection of password credentials associated with the service principal.',
    }),
  ),
  servicePrincipalType: Schema.optionalKey(
    Schema.String.annotate({ description: 'the type of the service principal' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional list of tags that you can apply to your service principals. Not nullable.',
    }),
  ),
}).annotate({
  description:
    'Active Directory service principal common properties shared among GET, POST and PATCH',
})

export type ServicePrincipalBase = Schema.Schema.Type<typeof ServicePrincipalBaseSchema>

export const ServicePrincipalCreateParametersSchema = ServicePrincipalBaseSchema.annotate({
  description: 'Request parameters for creating a new service principal.',
})

export type ServicePrincipalCreateParameters = Schema.Schema.Type<
  typeof ServicePrincipalCreateParametersSchema
>

export const ServicePrincipalListResultSchema = Schema.Struct({
  'odata.nextLink': Schema.optionalKey(
    Schema.String.annotate({ description: 'the URL to get the next set of results.' }),
  ),
  value: Schema.optionalKey(
    Schema.Array(ServicePrincipalSchema).annotate({
      description: 'the list of service principals.',
    }),
  ),
}).annotate({ description: 'Server response for get tenant service principals API call.' })

export type ServicePrincipalListResult = Schema.Schema.Type<typeof ServicePrincipalListResultSchema>

export const ServicePrincipalObjectResultSchema = Schema.Struct({
  'odata.metadata': Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL representing edm equivalent.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Object ID of the service principal with the specified application ID.',
    }),
  ),
}).annotate({ description: 'Service Principal Object Result.' })

export type ServicePrincipalObjectResult = Schema.Schema.Type<
  typeof ServicePrincipalObjectResultSchema
>

export const ServicePrincipalUpdateParametersSchema = ServicePrincipalBaseSchema.annotate({
  description: 'Request parameters for update an existing service principal.',
})

export type ServicePrincipalUpdateParameters = Schema.Schema.Type<
  typeof ServicePrincipalUpdateParametersSchema
>

export const SignInNameSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string value that can be used to classify user sign-in types in your directory, such as 'emailAddress' or 'userName'.",
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The sign-in used by the local account. Must be unique across the company/tenant. For example, 'johnc@example.com'.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['type', 'value'].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Contains information about a sign-in name of a local account user in an Azure Active Directory B2C tenant.',
  })

export type SignInName = Schema.Schema.Type<typeof SignInNameSchema>

export const UserSchema = DirectoryObjectSchema.annotate({
  description: 'Active Directory user information.',
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    givenName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The given name for the user.' }),
    ),
    immutableId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This must be specified if you are using a federated domain for the user's userPrincipalName (UPN) property when creating a new user account. It is used to associate an on-premises Active Directory user account with their Azure AD user object.",
      }),
    ),
    surname: Schema.optionalKey(
      Schema.String.annotate({ description: "The user's surname (family name or last name)." }),
    ),
    usageLocation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A two letter country code (ISO standard 3166). Required for users that will be assigned licenses due to legal requirement to check for availability of services in countries. Examples include: "US", "JP", and "GB".',
      }),
    ),
    userType: Schema.optionalKey(
      Schema.Literals(['Member', 'Guest']).annotate({
        description:
          "A string value that can be used to classify user types in your directory, such as 'Member' and 'Guest'.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['givenName', 'immutableId', 'surname', 'usageLocation', 'userType'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
    ),
  ),
)

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const UserCreateParametersSchema = UserBaseSchema.annotate({
  description: 'Request parameters for creating a new work or school account user.',
})

export type UserCreateParameters = Schema.Schema.Type<typeof UserCreateParametersSchema>

export const UserGetMemberGroupsParametersSchema = Schema.StructWithRest(
  Schema.Struct({
    securityEnabledOnly: Schema.Boolean.annotate({
      description:
        'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['securityEnabledOnly'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
      ),
    ),
  )
  .annotate({ description: 'Request parameters for GetMemberGroups API call.' })

export type UserGetMemberGroupsParameters = Schema.Schema.Type<
  typeof UserGetMemberGroupsParametersSchema
>

export const UserGetMemberGroupsResultSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of group IDs of which the user is a member.',
    }),
  ),
}).annotate({ description: 'Server response for GetMemberGroups API call.' })

export type UserGetMemberGroupsResult = Schema.Schema.Type<typeof UserGetMemberGroupsResultSchema>

export const UserListResultSchema = Schema.Struct({
  'odata.nextLink': Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to get the next set of results.' }),
  ),
  value: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'the list of users.' }),
  ),
}).annotate({ description: 'Server response for Get tenant users API call.' })

export type UserListResult = Schema.Schema.Type<typeof UserListResultSchema>

export const UserUpdateParametersSchema = UserBaseSchema.annotate({
  description: 'Request parameters for updating an existing work or school account user.',
})

export type UserUpdateParameters = Schema.Schema.Type<typeof UserUpdateParametersSchema>

export const ApiVersionParameterParamsSchema = Schema.String
export const TenantIDInPathParamsSchema = Schema.String
export const TopParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(999))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationListResultSchema),
})

export const postTenantIDApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(ApplicationCreateParametersSchema),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const getTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const deleteTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const patchTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(ApplicationUpdateParametersSchema),
})

export const postTenantIDApplicationsApplicationObjectIdLinksOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(AddOwnerParametersSchema),
})

export const deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        applicationObjectId: Schema.String,
        ownerObjectId: Schema.String,
        tenantID: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  })

export const getTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(KeyCredentialListResultSchema),
})

export const patchTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(KeyCredentialsUpdateParametersSchema),
})

export const getTenantIDApplicationsApplicationObjectIdOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(DirectoryObjectListResultSchema),
})

export const getTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(PasswordCredentialListResultSchema),
})

export const patchTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
    json: Schema.toStandardSchemaV1(PasswordCredentialsUpdateParametersSchema),
  },
)

export const getTenantIDDeletedApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationListResultSchema),
})

export const deleteTenantIDDeletedApplicationsApplicationObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const postTenantIDDeletedApplicationsObjectIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(ApplicationSchema),
})

export const getTenantIDDomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DomainListResultSchema),
})

export const getTenantIDDomainsDomainNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(DomainSchema),
})

export const postTenantIDGetObjectsByObjectIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(GetObjectsParametersSchema),
  response: Schema.toStandardSchemaV1(DirectoryObjectListResultSchema),
})

export const getTenantIDGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GroupListResultSchema),
})

export const postTenantIDGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(GroupCreateParametersSchema),
  response: Schema.toStandardSchemaV1(ADGroupSchema),
})

export const postTenantIDGroupsGroupObjectIdLinksMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ groupObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(GroupAddMemberParametersSchema),
})

export const deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupObjectId: Schema.String,
      memberObjectId: Schema.String,
      tenantID: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const getTenantIDGroupsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(ADGroupSchema),
})

export const deleteTenantIDGroupsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const postTenantIDGroupsObjectIdLinksOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(AddOwnerParametersSchema),
})

export const deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String,
      ownerObjectId: Schema.String,
      tenantID: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const postTenantIDGroupsObjectIdGetMemberGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(GroupGetMemberGroupsParametersSchema),
  response: Schema.toStandardSchemaV1(GroupGetMemberGroupsResultSchema),
})

export const getTenantIDGroupsObjectIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(DirectoryObjectListResultSchema),
})

export const getTenantIDGroupsObjectIdOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(DirectoryObjectListResultSchema),
})

export const postTenantIDIsMemberOfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(CheckGroupMembershipParametersSchema),
  response: Schema.toStandardSchemaV1(CheckGroupMembershipResultSchema),
})

export const getTenantIDMeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getTenantIDMeOwnedObjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(DirectoryObjectListResultSchema),
})

export const getTenantIDOauth2PermissionGrantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OAuth2PermissionGrantListResultSchema),
})

export const postTenantIDOauth2PermissionGrantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(OAuth2PermissionGrantSchema),
  response: Schema.toStandardSchemaV1(OAuth2PermissionGrantSchema),
})

export const deleteTenantIDOauth2PermissionGrantsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const getTenantIDServicePrincipalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ServicePrincipalListResultSchema),
})

export const postTenantIDServicePrincipalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(ServicePrincipalCreateParametersSchema),
  response: Schema.toStandardSchemaV1(ServicePrincipalSchema),
})

export const getTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(ServicePrincipalSchema),
})

export const deleteTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const patchTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(ServicePrincipalUpdateParametersSchema),
})

export const postTenantIDServicePrincipalsObjectIdLinksOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(AddOwnerParametersSchema),
})

export const deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String,
        ownerObjectId: Schema.String,
        tenantID: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  },
)

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignedToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(AppRoleAssignmentListResultSchema),
})

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(AppRoleAssignmentListResultSchema),
})

export const getTenantIDServicePrincipalsObjectIdKeyCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(KeyCredentialListResultSchema),
})

export const patchTenantIDServicePrincipalsObjectIdKeyCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(KeyCredentialsUpdateParametersSchema),
})

export const getTenantIDServicePrincipalsObjectIdOwnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(DirectoryObjectListResultSchema),
})

export const getTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(PasswordCredentialListResultSchema),
})

export const patchTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(PasswordCredentialsUpdateParametersSchema),
})

export const getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tenantID: Schema.String, applicationID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(ServicePrincipalObjectResultSchema),
})

export const getTenantIDUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      $filter: Schema.optionalKey(Schema.String),
      $expand: Schema.optionalKey(Schema.String),
      $top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(999))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      'api-version': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListResultSchema),
})

export const postTenantIDUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(UserCreateParametersSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postTenantIDUsersObjectIdGetMemberGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(UserGetMemberGroupsParametersSchema),
  response: Schema.toStandardSchemaV1(UserGetMemberGroupsResultSchema),
})

export const getTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ upnOrObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ upnOrObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
})

export const patchTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ upnOrObjectId: Schema.String, tenantID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String })),
  json: Schema.toStandardSchemaV1(UserUpdateParametersSchema),
})
