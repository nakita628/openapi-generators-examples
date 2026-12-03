import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DirectoryObjectSchema = z
  .looseObject({
    deletionTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The time at which the directory object was deleted.', readOnly: true })
      .exactOptional(),
    objectId: z.string().meta({ description: 'The object ID.', readOnly: true }).exactOptional(),
    objectType: z.string().meta({ description: 'The object type.' }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['deletionTimestamp', 'objectId', 'objectType'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Represents an Azure Active Directory object.' })

export type DirectoryObject = z.infer<typeof DirectoryObjectSchema>

export const ADGroupSchema = DirectoryObjectSchema.meta({
  description: 'Active Directory group information.',
})

export type ADGroup = z.infer<typeof ADGroupSchema>

export const AddOwnerParametersSchema = z
  .looseObject({
    url: z
      .string()
      .meta({
        description:
          'A owner object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the owner (user, application, servicePrincipal, group) to be added.',
      }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['url'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Request parameters for adding a owner to an application.' })

export type AddOwnerParameters = z.infer<typeof AddOwnerParametersSchema>

export const AppRoleSchema = z.object({
  allowedMemberTypes: z
    .array(z.string())
    .meta({
      description:
        "Specifies whether this app role definition can be assigned to users and groups by setting to 'User', or to other applications (that are accessing this application in daemon service scenarios) by setting to 'Application', or to both. ",
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Permission help text that appears in the admin app assignment and consent experiences.',
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'Display name for the permission that appears in the admin consent and app assignment experiences.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Unique role identifier inside the appRoles collection.' })
    .exactOptional(),
  isEnabled: z
    .boolean()
    .meta({
      description:
        'When creating or updating a role definition, this must be set to true (which is the default). To delete a role, this must first be set to false. At that point, in a subsequent call, this role may be removed.',
    })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'Specifies the value of the roles claim that the application should expect in the authentication and access tokens.',
    })
    .exactOptional(),
})

export type AppRole = z.infer<typeof AppRoleSchema>

export const AppRoleAssignmentSchema = DirectoryObjectSchema.meta({
  description: 'AppRoleAssignment information.',
})

export type AppRoleAssignment = z.infer<typeof AppRoleAssignmentSchema>

export const AppRoleAssignmentListResultSchema = z
  .object({
    'odata.nextLink': z
      .string()
      .meta({ description: 'The URL to get the next set of results.' })
      .exactOptional(),
    value: z
      .array(AppRoleAssignmentSchema)
      .meta({ description: 'A collection of AppRoleAssignment.' })
      .exactOptional(),
  })
  .meta({ description: 'AppRoleAssignment list operation result.' })

export type AppRoleAssignmentListResult = z.infer<typeof AppRoleAssignmentListResultSchema>

export const GroupMembershipClaimsSchema = z
  .enum(['None', 'SecurityGroup', 'All'])
  .meta({
    description:
      'Configures the groups claim issued in a user or OAuth 2.0 access token that the app expects.',
  })

export type GroupMembershipClaims = z.infer<typeof GroupMembershipClaimsSchema>

export const InformationalUrlSchema = z
  .object({
    marketing: z.string().meta({ description: 'The marketing URI' }).exactOptional(),
    privacy: z.string().meta({ description: 'The privacy policy URI' }).exactOptional(),
    support: z.string().meta({ description: 'The support URI' }).exactOptional(),
    termsOfService: z.string().meta({ description: 'The terms of service URI' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a group of URIs that provide terms of service, marketing, support and privacy policy information about an application. The default value for each string is null.',
  })

export type InformationalUrl = z.infer<typeof InformationalUrlSchema>

export const KeyCredentialSchema = z
  .looseObject({
    customKeyIdentifier: z.string().meta({ description: 'Custom Key Identifier' }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).meta({ description: 'End date.' }).exactOptional(),
    keyId: z.string().meta({ description: 'Key ID.' }).exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: "Type. Acceptable values are 'AsymmetricX509Cert' and 'Symmetric'." })
      .exactOptional(),
    usage: z
      .string()
      .meta({ description: "Usage. Acceptable values are 'Verify' and 'Sign'." })
      .exactOptional(),
    value: z.string().meta({ description: 'Key value.' }).exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['customKeyIdentifier', 'endDate', 'keyId', 'startDate', 'type', 'usage', 'value'].includes(
          key,
        ) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Active Directory Key Credential information.' })

export type KeyCredential = z.infer<typeof KeyCredentialSchema>

export const OAuth2PermissionSchema = z
  .object({
    adminConsentDescription: z
      .string()
      .meta({
        description:
          'Permission help text that appears in the admin consent and app assignment experiences.',
      })
      .exactOptional(),
    adminConsentDisplayName: z
      .string()
      .meta({
        description:
          'Display name for the permission that appears in the admin consent and app assignment experiences.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique scope permission identifier inside the oauth2Permissions collection.',
      })
      .exactOptional(),
    isEnabled: z
      .boolean()
      .meta({
        description:
          'When creating or updating a permission, this property must be set to true (which is the default). To delete a permission, this property must first be set to false. At that point, in a subsequent call, the permission may be removed. ',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Specifies whether this scope permission can be consented to by an end user, or whether it is a tenant-wide permission that must be consented to by a Company Administrator. Possible values are "User" or "Admin".',
      })
      .exactOptional(),
    userConsentDescription: z
      .string()
      .meta({
        description: 'Permission help text that appears in the end user consent experience.',
      })
      .exactOptional(),
    userConsentDisplayName: z
      .string()
      .meta({
        description:
          'Display name for the permission that appears in the end user consent experience.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the scope claim that the resource application should expect in the OAuth 2.0 access token.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an OAuth 2.0 delegated permission scope. The specified OAuth 2.0 delegated permission scopes may be requested by client applications (through the requiredResourceAccess collection on the Application object) when calling a resource application. The oauth2Permissions property of the ServicePrincipal entity and of the Application entity is a collection of OAuth2Permission.',
  })

export type OAuth2Permission = z.infer<typeof OAuth2PermissionSchema>

export const OptionalClaimSchema = z
  .object({
    additionalProperties: z.object({}).exactOptional(),
    essential: z.boolean().meta({ description: 'Is this a required claim.' }).exactOptional(),
    name: z.string().meta({ description: 'Claim name.' }).exactOptional(),
    source: z.string().meta({ description: 'Claim source.' }).exactOptional(),
  })
  .meta({ description: 'Specifying the claims to be included in a token.' })

export type OptionalClaim = z.infer<typeof OptionalClaimSchema>

export const OptionalClaimsSchema = z
  .object({
    accessToken: z
      .array(OptionalClaimSchema)
      .meta({ description: 'Optional claims requested to be included in the access token.' })
      .exactOptional(),
    idToken: z
      .array(OptionalClaimSchema)
      .meta({ description: 'Optional claims requested to be included in the id token.' })
      .exactOptional(),
    samlToken: z
      .array(OptionalClaimSchema)
      .meta({ description: 'Optional claims requested to be included in the saml token.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifying the claims to be included in the token.' })

export type OptionalClaims = z.infer<typeof OptionalClaimsSchema>

export const PasswordCredentialSchema = z
  .looseObject({
    customKeyIdentifier: z.string().meta({ description: 'Custom Key Identifier' }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).meta({ description: 'End date.' }).exactOptional(),
    keyId: z.string().meta({ description: 'Key ID.' }).exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date.' })
      .exactOptional(),
    value: z.string().meta({ description: 'Key value.' }).exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['customKeyIdentifier', 'endDate', 'keyId', 'startDate', 'value'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Active Directory Password Credential information.' })

export type PasswordCredential = z.infer<typeof PasswordCredentialSchema>

export const PreAuthorizedApplicationExtensionSchema = z
  .object({
    conditions: z
      .array(z.string())
      .meta({ description: "The extension's conditions." })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation of an app PreAuthorizedApplicationExtension required by a pre authorized client app.',
  })

export type PreAuthorizedApplicationExtension = z.infer<
  typeof PreAuthorizedApplicationExtensionSchema
>

export const PreAuthorizedApplicationPermissionSchema = z
  .object({
    accessGrants: z
      .array(z.string())
      .meta({ description: 'The list of permissions.' })
      .exactOptional(),
    directAccessGrant: z
      .boolean()
      .meta({
        description: 'Indicates whether the permission set is DirectAccess or impersonation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the pre-authorized permissions.' })

export type PreAuthorizedApplicationPermission = z.infer<
  typeof PreAuthorizedApplicationPermissionSchema
>

export const PreAuthorizedApplicationSchema = z
  .object({
    appId: z.string().meta({ description: 'Represents the application id.' }).exactOptional(),
    extensions: z
      .array(PreAuthorizedApplicationExtensionSchema)
      .meta({ description: 'Collection of extensions from the resource application.' })
      .exactOptional(),
    permissions: z
      .array(PreAuthorizedApplicationPermissionSchema)
      .meta({
        description:
          'Collection of required app permissions/entitlements from the resource application.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about pre authorized client application.' })

export type PreAuthorizedApplication = z.infer<typeof PreAuthorizedApplicationSchema>

export const ResourceAccessSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for one of the OAuth2Permission or AppRole instances that the resource application exposes.',
      }),
    type: z
      .string()
      .meta({
        description:
          'Specifies whether the id property references an OAuth2Permission or an AppRole. Possible values are "scope" or "role".',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['id', 'type'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({
    description:
      'Specifies an OAuth 2.0 permission scope or an app role that an application requires. The resourceAccess property of the RequiredResourceAccess type is a collection of ResourceAccess.',
  })

export type ResourceAccess = z.infer<typeof ResourceAccessSchema>

export const RequiredResourceAccessSchema = z
  .looseObject({
    resourceAccess: z
      .array(ResourceAccessSchema)
      .meta({
        description:
          'The list of OAuth2.0 permission scopes and app roles that the application requires from the specified resource.',
      }),
    resourceAppId: z
      .string()
      .meta({
        description:
          'The unique identifier for the resource that the application requires access to. This should be equal to the appId declared on the target resource application.',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['resourceAccess', 'resourceAppId'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({
    description:
      'Specifies the set of OAuth 2.0 permission scopes and app roles under the specified resource that an application requires access to. The specified OAuth 2.0 permission scopes may be requested by client applications (through the requiredResourceAccess collection) when calling a resource application. The requiredResourceAccess property of the Application entity is a collection of RequiredResourceAccess.',
  })

export type RequiredResourceAccess = z.infer<typeof RequiredResourceAccessSchema>

export const ApplicationSchema = DirectoryObjectSchema.meta({
  description: 'Active Directory application information.',
})

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationBaseSchema = z
  .object({
    allowGuestsSignIn: z
      .boolean()
      .meta({
        description:
          'A property on the application to indicate if the application accepts other IDPs or not or partially accepts.',
      })
      .exactOptional(),
    allowPassthroughUsers: z
      .boolean()
      .meta({
        description:
          'Indicates that the application supports pass through users who have no presence in the resource tenant.',
      })
      .exactOptional(),
    appLogoUrl: z
      .string()
      .meta({ description: 'The url for the application logo image stored in a CDN.' })
      .exactOptional(),
    appPermissions: z
      .array(z.string())
      .meta({ description: 'The application permissions.' })
      .exactOptional(),
    appRoles: z
      .array(AppRoleSchema)
      .meta({
        description:
          'The collection of application roles that an application may declare. These roles can be assigned to users, groups or service principals.',
      })
      .exactOptional(),
    availableToOtherTenants: z
      .boolean()
      .meta({ description: 'Whether the application is available to other tenants.' })
      .exactOptional(),
    errorUrl: z
      .string()
      .meta({
        description:
          'A URL provided by the author of the application to report errors when using the application.',
      })
      .exactOptional(),
    groupMembershipClaims: GroupMembershipClaimsSchema.exactOptional(),
    homepage: z.string().meta({ description: 'The home page of the application.' }).exactOptional(),
    informationalUrls: InformationalUrlSchema.exactOptional(),
    isDeviceOnlyAuthSupported: z
      .boolean()
      .meta({
        description:
          'Specifies whether this application supports device authentication without a user. The default is false.',
      })
      .exactOptional(),
    keyCredentials: z
      .array(KeyCredentialSchema)
      .meta({ description: 'A collection of KeyCredential objects.' })
      .exactOptional(),
    knownClientApplications: z
      .array(z.string())
      .meta({
        description:
          'Client applications that are tied to this resource application. Consent to any of the known client applications will result in implicit consent to the resource application through a combined consent dialog (showing the OAuth permission scopes required by the client and the resource).',
      })
      .exactOptional(),
    logoutUrl: z.string().meta({ description: 'the url of the logout page' }).exactOptional(),
    oauth2AllowImplicitFlow: z
      .boolean()
      .meta({ description: 'Whether to allow implicit grant flow for OAuth2' })
      .exactOptional(),
    oauth2AllowUrlPathMatching: z
      .boolean()
      .meta({
        description:
          'Specifies whether during a token Request Azure AD will allow path matching of the redirect URI against the applications collection of replyURLs. The default is false.',
      })
      .exactOptional(),
    oauth2Permissions: z
      .array(OAuth2PermissionSchema)
      .meta({
        description:
          'The collection of OAuth 2.0 permission scopes that the web API (resource) application exposes to client applications. These permission scopes may be granted to client applications during consent.',
      })
      .exactOptional(),
    oauth2RequirePostResponse: z
      .boolean()
      .meta({
        description:
          'Specifies whether, as part of OAuth 2.0 token requests, Azure AD will allow POST requests, as opposed to GET requests. The default is false, which specifies that only GET requests will be allowed.',
      })
      .exactOptional(),
    optionalClaims: OptionalClaimsSchema.exactOptional(),
    orgRestrictions: z
      .array(z.string())
      .meta({ description: 'A list of tenants allowed to access application.' })
      .exactOptional(),
    passwordCredentials: z
      .array(PasswordCredentialSchema)
      .meta({ description: 'A collection of PasswordCredential objects' })
      .exactOptional(),
    preAuthorizedApplications: z
      .array(PreAuthorizedApplicationSchema)
      .meta({ description: 'list of pre-authorized applications.' })
      .exactOptional(),
    publicClient: z
      .boolean()
      .meta({
        description:
          'Specifies whether this application is a public client (such as an installed application running on a mobile device). Default is false.',
      })
      .exactOptional(),
    publisherDomain: z
      .string()
      .meta({ description: 'Reliable domain which can be used to identify an application.' })
      .exactOptional(),
    replyUrls: z
      .array(z.string())
      .meta({ description: 'A collection of reply URLs for the application.' })
      .exactOptional(),
    requiredResourceAccess: z
      .array(RequiredResourceAccessSchema)
      .meta({
        description:
          'Specifies resources that this application requires access to and the set of OAuth permission scopes and application roles that it needs under each of those resources. This pre-configuration of required resource access drives the consent experience.',
      })
      .exactOptional(),
    samlMetadataUrl: z
      .string()
      .meta({ description: 'The URL to the SAML metadata for the application.' })
      .exactOptional(),
    signInAudience: z
      .string()
      .meta({
        description:
          'Audience for signing in to the application (AzureADMyOrganization, AzureADAllOrganizations, AzureADAndMicrosoftAccounts).',
      })
      .exactOptional(),
    wwwHomepage: z.string().meta({ description: 'The primary Web page.' }).exactOptional(),
  })
  .meta({
    description: 'Active Directive Application common properties shared among GET, POST and PATCH',
  })

export type ApplicationBase = z.infer<typeof ApplicationBaseSchema>

export const ApplicationCreateParametersSchema = ApplicationBaseSchema.meta({
  description: 'Request parameters for creating a new application.',
})

export type ApplicationCreateParameters = z.infer<typeof ApplicationCreateParametersSchema>

export const ApplicationListResultSchema = z
  .object({
    'odata.nextLink': z
      .string()
      .meta({ description: 'The URL to get the next set of results.' })
      .exactOptional(),
    value: z
      .array(ApplicationSchema)
      .meta({ description: 'A collection of applications.' })
      .exactOptional(),
  })
  .meta({ description: 'Application list operation result.' })

export type ApplicationListResult = z.infer<typeof ApplicationListResultSchema>

export const ApplicationUpdateParametersSchema = ApplicationBaseSchema.meta({
  description: 'Request parameters for updating a new application.',
})

export type ApplicationUpdateParameters = z.infer<typeof ApplicationUpdateParametersSchema>

export const CheckGroupMembershipParametersSchema = z
  .looseObject({
    groupId: z.string().meta({ description: 'The object ID of the group to check.' }),
    memberId: z
      .string()
      .meta({
        description:
          'The object ID of the contact, group, user, or service principal to check for membership in the specified group.',
      }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['groupId', 'memberId'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Request parameters for IsMemberOf API call.' })

export type CheckGroupMembershipParameters = z.infer<typeof CheckGroupMembershipParametersSchema>

export const CheckGroupMembershipResultSchema = z
  .looseObject({
    value: z
      .boolean()
      .meta({
        description:
          'True if the specified user, group, contact, or service principal has either direct or transitive membership in the specified group; otherwise, false.',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['value'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Server response for IsMemberOf API call' })

export type CheckGroupMembershipResult = z.infer<typeof CheckGroupMembershipResultSchema>

export const DirectoryObjectListResultSchema = z
  .object({
    'odata.nextLink': z
      .string()
      .meta({ description: 'The URL to get the next set of results.' })
      .exactOptional(),
    value: z
      .array(DirectoryObjectSchema)
      .meta({ description: 'A collection of DirectoryObject.' })
      .exactOptional(),
  })
  .meta({ description: 'DirectoryObject list operation result.' })

export type DirectoryObjectListResult = z.infer<typeof DirectoryObjectListResultSchema>

export const DomainSchema = z
  .looseObject({
    authenticationType: z
      .string()
      .meta({ description: 'the type of the authentication into the domain.', readOnly: true })
      .exactOptional(),
    isDefault: z
      .boolean()
      .meta({ description: 'if this is the default domain in the tenant.', readOnly: true })
      .exactOptional(),
    isVerified: z
      .boolean()
      .meta({ description: "if this domain's ownership is verified.", readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'the domain name.' }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['authenticationType', 'isDefault', 'isVerified', 'name'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Active Directory Domain information.' })

export type Domain = z.infer<typeof DomainSchema>

export const DomainListResultSchema = z
  .object({
    value: z.array(DomainSchema).meta({ description: 'the list of domains.' }).exactOptional(),
  })
  .meta({ description: 'Server response for Get tenant domains API call.' })

export type DomainListResult = z.infer<typeof DomainListResultSchema>

export const ErrorMessageSchema = z
  .object({ value: z.string().meta({ description: 'Error message value.' }).exactOptional() })
  .meta({ description: 'Active Directory error message.' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const GetObjectsParametersSchema = z
  .looseObject({
    includeDirectoryObjectReferences: z
      .boolean()
      .meta({ description: 'If true, also searches for object IDs in the partner tenant.' })
      .exactOptional(),
    objectIds: z
      .array(z.string())
      .meta({ description: 'The requested object IDs.' })
      .exactOptional(),
    types: z.array(z.string()).meta({ description: 'The requested object types.' }).exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['includeDirectoryObjectReferences', 'objectIds', 'types'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Request parameters for the GetObjectsByObjectIds API.' })

export type GetObjectsParameters = z.infer<typeof GetObjectsParametersSchema>

export const OdataErrorSchema = z
  .object({
    code: z.string().meta({ description: 'Error code.' }).exactOptional(),
    message: ErrorMessageSchema.exactOptional(),
  })
  .meta({ description: 'Active Directory OData error information.' })

export type OdataError = z.infer<typeof OdataErrorSchema>

export const GraphErrorSchema = z
  .object({ 'odata.error': OdataErrorSchema.exactOptional() })
  .meta({ description: 'Active Directory error information.' })

export type GraphError = z.infer<typeof GraphErrorSchema>

export const GroupAddMemberParametersSchema = z
  .looseObject({
    url: z
      .string()
      .meta({
        description:
          'A member object URL, such as "https://graph.windows.net/0b1f9851-1bf0-433f-aec3-cb9272f093dc/directoryObjects/f260bbc4-c254-447b-94cf-293b5ec434dd", where "0b1f9851-1bf0-433f-aec3-cb9272f093dc" is the tenantId and "f260bbc4-c254-447b-94cf-293b5ec434dd" is the objectId of the member (user, application, servicePrincipal, group) to be added.',
      }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['url'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Request parameters for adding a member to a group.' })

export type GroupAddMemberParameters = z.infer<typeof GroupAddMemberParametersSchema>

export const GroupCreateParametersSchema = z
  .looseObject({
    displayName: z.string().meta({ description: 'Group display name' }),
    mailEnabled: z
      .literal(false)
      .meta({
        description:
          'Whether the group is mail-enabled. Must be false. This is because only pure security groups can be created using the Graph API.',
      }),
    mailNickname: z.string().meta({ description: 'Mail nickname' }),
    securityEnabled: z
      .literal(true)
      .meta({
        description:
          'Whether the group is a security group. Must be true. This is because only pure security groups can be created using the Graph API.',
      }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['displayName', 'mailEnabled', 'mailNickname', 'securityEnabled'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Request parameters for creating a new group.' })

export type GroupCreateParameters = z.infer<typeof GroupCreateParametersSchema>

export const GroupGetMemberGroupsParametersSchema = z
  .looseObject({
    securityEnabledOnly: z
      .boolean()
      .meta({
        description:
          'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
      }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['securityEnabledOnly'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Request parameters for GetMemberGroups API call.' })

export type GroupGetMemberGroupsParameters = z.infer<typeof GroupGetMemberGroupsParametersSchema>

export const GroupGetMemberGroupsResultSchema = z
  .object({
    value: z
      .array(z.string())
      .meta({ description: 'A collection of group IDs of which the group is a member.' })
      .exactOptional(),
  })
  .meta({ description: 'Server response for GetMemberGroups API call.' })

export type GroupGetMemberGroupsResult = z.infer<typeof GroupGetMemberGroupsResultSchema>

export const GroupListResultSchema = z
  .object({
    'odata.nextLink': z
      .string()
      .meta({ description: 'The URL to get the next set of results.' })
      .exactOptional(),
    value: z
      .array(ADGroupSchema)
      .meta({ description: 'A collection of Active Directory groups.' })
      .exactOptional(),
  })
  .meta({ description: 'Server response for Get tenant groups API call' })

export type GroupListResult = z.infer<typeof GroupListResultSchema>

export const KeyCredentialListResultSchema = z
  .object({
    value: z
      .array(KeyCredentialSchema)
      .meta({ description: 'A collection of KeyCredentials.' })
      .exactOptional(),
  })
  .meta({ description: 'KeyCredential list operation result.' })

export type KeyCredentialListResult = z.infer<typeof KeyCredentialListResultSchema>

export const KeyCredentialsUpdateParametersSchema = z
  .object({
    value: z.array(KeyCredentialSchema).meta({ description: 'A collection of KeyCredentials.' }),
  })
  .meta({ description: 'Request parameters for a KeyCredentials update operation' })

export type KeyCredentialsUpdateParameters = z.infer<typeof KeyCredentialsUpdateParametersSchema>

export const OAuth2PermissionGrantSchema = z
  .object({
    clientId: z
      .string()
      .meta({
        description:
          "The id of the resource's service principal granted consent to impersonate the user when accessing the resource (represented by the resourceId property).",
      })
      .exactOptional(),
    consentType: z
      .enum(['AllPrincipals', 'Principal'])
      .meta({
        description:
          'Indicates if consent was provided by the administrator (on behalf of the organization) or by an individual.',
      })
      .exactOptional(),
    expiryTime: z.string().meta({ description: 'Expiry time for TTL' }).exactOptional(),
    objectId: z.string().meta({ description: 'The id of the permission grant' }).exactOptional(),
    'odata.type': z
      .string()
      .meta({ description: 'Microsoft.DirectoryServices.OAuth2PermissionGrant' })
      .exactOptional(),
    principalId: z
      .string()
      .meta({
        description:
          'When consent type is Principal, this property specifies the id of the user that granted consent and applies only for that user.',
      })
      .exactOptional(),
    resourceId: z
      .string()
      .meta({ description: 'Object Id of the resource you want to grant' })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'Specifies the value of the scope claim that the resource application should expect in the OAuth 2.0 access token. For example, User.Read',
      })
      .exactOptional(),
    startTime: z.string().meta({ description: 'Start time for TTL' }).exactOptional(),
  })
  .meta({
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
  })

export type OAuth2PermissionGrant = z.infer<typeof OAuth2PermissionGrantSchema>

export const OAuth2PermissionGrantListResultSchema = z
  .object({
    'odata.nextLink': z
      .string()
      .meta({ description: 'the URL to get the next set of results.' })
      .exactOptional(),
    value: z
      .array(OAuth2PermissionGrantSchema)
      .meta({ description: 'the list of oauth2 permissions grants' })
      .exactOptional(),
  })
  .meta({ description: 'Server response for get oauth2 permissions grants' })

export type OAuth2PermissionGrantListResult = z.infer<typeof OAuth2PermissionGrantListResultSchema>

export const PasswordCredentialListResultSchema = z
  .object({
    value: z
      .array(PasswordCredentialSchema)
      .meta({ description: 'A collection of PasswordCredentials.' })
      .exactOptional(),
  })
  .meta({ description: 'PasswordCredential list operation result.' })

export type PasswordCredentialListResult = z.infer<typeof PasswordCredentialListResultSchema>

export const PasswordCredentialsUpdateParametersSchema = z
  .object({
    value: z
      .array(PasswordCredentialSchema)
      .meta({ description: 'A collection of PasswordCredentials.' }),
  })
  .meta({ description: 'Request parameters for a PasswordCredentials update operation.' })

export type PasswordCredentialsUpdateParameters = z.infer<
  typeof PasswordCredentialsUpdateParametersSchema
>

export const PasswordProfileSchema = z
  .looseObject({
    forceChangePasswordNextLogin: z
      .boolean()
      .meta({ description: 'Whether to force a password change on next login.' })
      .exactOptional(),
    password: z.string().meta({ description: 'Password' }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['forceChangePasswordNextLogin', 'password'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'The password profile associated with a user.' })

export type PasswordProfile = z.infer<typeof PasswordProfileSchema>

export const ServicePrincipalSchema = DirectoryObjectSchema.meta({
  description: 'Active Directory service principal information.',
})

export type ServicePrincipal = z.infer<typeof ServicePrincipalSchema>

export const ServicePrincipalBaseSchema = z
  .object({
    accountEnabled: z
      .boolean()
      .meta({ description: 'whether or not the service principal account is enabled' })
      .exactOptional(),
    appRoleAssignmentRequired: z
      .boolean()
      .meta({
        description:
          'Specifies whether an AppRoleAssignment to a user or group is required before Azure AD will issue a user or access token to the application.',
      })
      .exactOptional(),
    keyCredentials: z
      .array(KeyCredentialSchema)
      .meta({
        description: 'The collection of key credentials associated with the service principal.',
      })
      .exactOptional(),
    passwordCredentials: z
      .array(PasswordCredentialSchema)
      .meta({
        description:
          'The collection of password credentials associated with the service principal.',
      })
      .exactOptional(),
    servicePrincipalType: z
      .string()
      .meta({ description: 'the type of the service principal' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Optional list of tags that you can apply to your service principals. Not nullable.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Active Directory service principal common properties shared among GET, POST and PATCH',
  })

export type ServicePrincipalBase = z.infer<typeof ServicePrincipalBaseSchema>

export const ServicePrincipalCreateParametersSchema = ServicePrincipalBaseSchema.meta({
  description: 'Request parameters for creating a new service principal.',
})

export type ServicePrincipalCreateParameters = z.infer<
  typeof ServicePrincipalCreateParametersSchema
>

export const ServicePrincipalListResultSchema = z
  .object({
    'odata.nextLink': z
      .string()
      .meta({ description: 'the URL to get the next set of results.' })
      .exactOptional(),
    value: z
      .array(ServicePrincipalSchema)
      .meta({ description: 'the list of service principals.' })
      .exactOptional(),
  })
  .meta({ description: 'Server response for get tenant service principals API call.' })

export type ServicePrincipalListResult = z.infer<typeof ServicePrincipalListResultSchema>

export const ServicePrincipalObjectResultSchema = z
  .object({
    'odata.metadata': z
      .string()
      .meta({ description: 'The URL representing edm equivalent.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The Object ID of the service principal with the specified application ID.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Service Principal Object Result.' })

export type ServicePrincipalObjectResult = z.infer<typeof ServicePrincipalObjectResultSchema>

export const ServicePrincipalUpdateParametersSchema = ServicePrincipalBaseSchema.meta({
  description: 'Request parameters for update an existing service principal.',
})

export type ServicePrincipalUpdateParameters = z.infer<
  typeof ServicePrincipalUpdateParametersSchema
>

export const SignInNameSchema = z
  .looseObject({
    type: z
      .string()
      .meta({
        description:
          "A string value that can be used to classify user sign-in types in your directory, such as 'emailAddress' or 'userName'.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "The sign-in used by the local account. Must be unique across the company/tenant. For example, 'johnc@example.com'.",
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['type', 'value'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({
    description:
      'Contains information about a sign-in name of a local account user in an Azure Active Directory B2C tenant.',
  })

export type SignInName = z.infer<typeof SignInNameSchema>

export const UserSchema = DirectoryObjectSchema.meta({
  description: 'Active Directory user information.',
})

export type User = z.infer<typeof UserSchema>

export const UserBaseSchema = z
  .looseObject({
    givenName: z.string().meta({ description: 'The given name for the user.' }).exactOptional(),
    immutableId: z
      .string()
      .meta({
        description:
          "This must be specified if you are using a federated domain for the user's userPrincipalName (UPN) property when creating a new user account. It is used to associate an on-premises Active Directory user account with their Azure AD user object.",
      })
      .exactOptional(),
    surname: z
      .string()
      .meta({ description: "The user's surname (family name or last name)." })
      .exactOptional(),
    usageLocation: z
      .string()
      .meta({
        description:
          'A two letter country code (ISO standard 3166). Required for users that will be assigned licenses due to legal requirement to check for availability of services in countries. Examples include: "US", "JP", and "GB".',
      })
      .exactOptional(),
    userType: z
      .enum(['Member', 'Guest'])
      .meta({
        description:
          "A string value that can be used to classify user types in your directory, such as 'Member' and 'Guest'.",
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['givenName', 'immutableId', 'surname', 'usageLocation', 'userType'].includes(key) ||
        z.object({}).safeParse(value).success,
    ),
  )

export type UserBase = z.infer<typeof UserBaseSchema>

export const UserCreateParametersSchema = UserBaseSchema.meta({
  description: 'Request parameters for creating a new work or school account user.',
})

export type UserCreateParameters = z.infer<typeof UserCreateParametersSchema>

export const UserGetMemberGroupsParametersSchema = z
  .looseObject({
    securityEnabledOnly: z
      .boolean()
      .meta({
        description:
          'If true, only membership in security-enabled groups should be checked. Otherwise, membership in all groups should be checked.',
      }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['securityEnabledOnly'].includes(key) || z.object({}).safeParse(value).success,
    ),
  )
  .meta({ description: 'Request parameters for GetMemberGroups API call.' })

export type UserGetMemberGroupsParameters = z.infer<typeof UserGetMemberGroupsParametersSchema>

export const UserGetMemberGroupsResultSchema = z
  .object({
    value: z
      .array(z.string())
      .meta({ description: 'A collection of group IDs of which the user is a member.' })
      .exactOptional(),
  })
  .meta({ description: 'Server response for GetMemberGroups API call.' })

export type UserGetMemberGroupsResult = z.infer<typeof UserGetMemberGroupsResultSchema>

export const UserListResultSchema = z
  .object({
    'odata.nextLink': z
      .string()
      .meta({ description: 'The URL to get the next set of results.' })
      .exactOptional(),
    value: z.array(UserSchema).meta({ description: 'the list of users.' }).exactOptional(),
  })
  .meta({ description: 'Server response for Get tenant users API call.' })

export type UserListResult = z.infer<typeof UserListResultSchema>

export const UserUpdateParametersSchema = UserBaseSchema.meta({
  description: 'Request parameters for updating an existing work or school account user.',
})

export type UserUpdateParameters = z.infer<typeof UserUpdateParametersSchema>

export const ApiVersionParameterParamsSchema = z.string()
export const TenantIDInPathParamsSchema = z.string()
export const TopParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(999),
  )
  .default(100)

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
  param: z.object({ tenantID: z.string() }),
  query: z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
  response: ApplicationListResultSchema,
})

export const postTenantIDApplicationsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: ApplicationCreateParametersSchema,
  response: ApplicationSchema,
})

export const getTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: ApplicationSchema,
})

export const deleteTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const patchTenantIDApplicationsApplicationObjectIdHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: ApplicationUpdateParametersSchema,
})

export const postTenantIDApplicationsApplicationObjectIdLinksOwnersHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: AddOwnerParametersSchema,
})

export const deleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdHandler =
  defineHandler({
    param: z.object({
      applicationObjectId: z.string(),
      ownerObjectId: z.string(),
      tenantID: z.string(),
    }),
    query: z.object({ 'api-version': z.string() }),
  })

export const getTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: KeyCredentialListResultSchema,
})

export const patchTenantIDApplicationsApplicationObjectIdKeyCredentialsHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: KeyCredentialsUpdateParametersSchema,
})

export const getTenantIDApplicationsApplicationObjectIdOwnersHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: PasswordCredentialListResultSchema,
})

export const patchTenantIDApplicationsApplicationObjectIdPasswordCredentialsHandler = defineHandler(
  {
    param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
    query: z.object({ 'api-version': z.string() }),
    json: PasswordCredentialsUpdateParametersSchema,
  },
)

export const getTenantIDDeletedApplicationsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
  response: ApplicationListResultSchema,
})

export const deleteTenantIDDeletedApplicationsApplicationObjectIdHandler = defineHandler({
  param: z.object({ applicationObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const postTenantIDDeletedApplicationsObjectIdRestoreHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: ApplicationSchema,
})

export const getTenantIDDomainsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
  response: DomainListResultSchema,
})

export const getTenantIDDomainsDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: DomainSchema,
})

export const postTenantIDGetObjectsByObjectIdsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: GetObjectsParametersSchema,
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDGroupsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
  response: GroupListResultSchema,
})

export const postTenantIDGroupsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: GroupCreateParametersSchema,
  response: ADGroupSchema,
})

export const postTenantIDGroupsGroupObjectIdLinksMembersHandler = defineHandler({
  param: z.object({ groupObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: GroupAddMemberParametersSchema,
})

export const deleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdHandler = defineHandler({
  param: z.object({ groupObjectId: z.string(), memberObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const getTenantIDGroupsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: ADGroupSchema,
})

export const deleteTenantIDGroupsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const postTenantIDGroupsObjectIdLinksOwnersHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: AddOwnerParametersSchema,
})

export const deleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string(), ownerObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const postTenantIDGroupsObjectIdGetMemberGroupsHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: GroupGetMemberGroupsParametersSchema,
  response: GroupGetMemberGroupsResultSchema,
})

export const getTenantIDGroupsObjectIdMembersHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDGroupsObjectIdOwnersHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: DirectoryObjectListResultSchema,
})

export const postTenantIDIsMemberOfHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: CheckGroupMembershipParametersSchema,
  response: CheckGroupMembershipResultSchema,
})

export const getTenantIDMeHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: UserSchema,
})

export const getTenantIDMeOwnedObjectsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDOauth2PermissionGrantsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
  response: OAuth2PermissionGrantListResultSchema,
})

export const postTenantIDOauth2PermissionGrantsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: OAuth2PermissionGrantSchema,
  response: OAuth2PermissionGrantSchema,
})

export const deleteTenantIDOauth2PermissionGrantsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const getTenantIDServicePrincipalsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
  response: ServicePrincipalListResultSchema,
})

export const postTenantIDServicePrincipalsHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: ServicePrincipalCreateParametersSchema,
  response: ServicePrincipalSchema,
})

export const getTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: ServicePrincipalSchema,
})

export const deleteTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const patchTenantIDServicePrincipalsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: ServicePrincipalUpdateParametersSchema,
})

export const postTenantIDServicePrincipalsObjectIdLinksOwnersHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: AddOwnerParametersSchema,
})

export const deleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdHandler = defineHandler(
  {
    param: z.object({ objectId: z.string(), ownerObjectId: z.string(), tenantID: z.string() }),
    query: z.object({ 'api-version': z.string() }),
  },
)

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignedToHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: AppRoleAssignmentListResultSchema,
})

export const getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: AppRoleAssignmentListResultSchema,
})

export const getTenantIDServicePrincipalsObjectIdKeyCredentialsHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: KeyCredentialListResultSchema,
})

export const patchTenantIDServicePrincipalsObjectIdKeyCredentialsHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: KeyCredentialsUpdateParametersSchema,
})

export const getTenantIDServicePrincipalsObjectIdOwnersHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: DirectoryObjectListResultSchema,
})

export const getTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: PasswordCredentialListResultSchema,
})

export const patchTenantIDServicePrincipalsObjectIdPasswordCredentialsHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: PasswordCredentialsUpdateParametersSchema,
})

export const getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdHandler = defineHandler({
  param: z.object({ tenantID: z.string(), applicationID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: ServicePrincipalObjectResultSchema,
})

export const getTenantIDUsersHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({
    $filter: z.string().exactOptional(),
    $expand: z.string().exactOptional(),
    $top: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(999),
      )
      .default(100)
      .exactOptional(),
    'api-version': z.string(),
  }),
  response: UserListResultSchema,
})

export const postTenantIDUsersHandler = defineHandler({
  param: z.object({ tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: UserCreateParametersSchema,
  response: UserSchema,
})

export const postTenantIDUsersObjectIdGetMemberGroupsHandler = defineHandler({
  param: z.object({ objectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: UserGetMemberGroupsParametersSchema,
  response: UserGetMemberGroupsResultSchema,
})

export const getTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: z.object({ upnOrObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  response: UserSchema,
})

export const deleteTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: z.object({ upnOrObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
})

export const patchTenantIDUsersUpnOrObjectIdHandler = defineHandler({
  param: z.object({ upnOrObjectId: z.string(), tenantID: z.string() }),
  query: z.object({ 'api-version': z.string() }),
  json: UserUpdateParametersSchema,
})
