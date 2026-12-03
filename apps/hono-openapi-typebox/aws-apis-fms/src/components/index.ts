import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AWSAccountIdSchema = Type.String({
  ref: 'AWSAccountId',
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 1024,
})

export type AWSAccountId = Static<typeof AWSAccountIdSchema>

export const AssociateAdminAccountRequestSchema = Type.Object(
  {
    AdminAccount: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services account ID to associate with Firewall Manager as the Firewall Manager default administrator account. This account must be a member account of the organization in Organizations whose resources you want to protect. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>. ',
      }),
    ]),
  },
  { ref: 'AssociateAdminAccountRequest' },
)

export type AssociateAdminAccountRequest = Static<typeof AssociateAdminAccountRequestSchema>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ThirdPartyFirewallAssociationStatusSchema = Type.Union(
  [
    Type.Literal('ONBOARDING'),
    Type.Literal('ONBOARD_COMPLETE'),
    Type.Literal('OFFBOARDING'),
    Type.Literal('OFFBOARD_COMPLETE'),
    Type.Literal('NOT_EXIST'),
  ],
  { ref: 'ThirdPartyFirewallAssociationStatus' },
)

export type ThirdPartyFirewallAssociationStatus = Static<
  typeof ThirdPartyFirewallAssociationStatusSchema
>

export const AssociateThirdPartyFirewallResponseSchema = Type.Object(
  {
    ThirdPartyFirewallStatus: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallAssociationStatusSchema,
        Type.Any({
          description:
            "<p>The current status for setting a Firewall Manager policy administrator's account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'AssociateThirdPartyFirewallResponse' },
)

export type AssociateThirdPartyFirewallResponse = Static<
  typeof AssociateThirdPartyFirewallResponseSchema
>

export const ThirdPartyFirewallSchema = Type.Union(
  [Type.Literal('PALO_ALTO_NETWORKS_CLOUD_NGFW'), Type.Literal('FORTIGATE_CLOUD_NATIVE_FIREWALL')],
  { ref: 'ThirdPartyFirewall' },
)

export type ThirdPartyFirewall = Static<typeof ThirdPartyFirewallSchema>

export const AssociateThirdPartyFirewallRequestSchema = Type.Object(
  {
    ThirdPartyFirewall: Type.Intersect([
      ThirdPartyFirewallSchema,
      Type.Any({ description: 'The name of the third-party firewall vendor.' }),
    ]),
  },
  { ref: 'AssociateThirdPartyFirewallRequest' },
)

export type AssociateThirdPartyFirewallRequest = Static<
  typeof AssociateThirdPartyFirewallRequestSchema
>

export const IdentifierSchema = Type.String({
  ref: 'Identifier',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 2048,
})

export type Identifier = Static<typeof IdentifierSchema>

export const FailedItemReasonSchema = Type.Union(
  [
    Type.Literal('NOT_VALID_ARN'),
    Type.Literal('NOT_VALID_PARTITION'),
    Type.Literal('NOT_VALID_REGION'),
    Type.Literal('NOT_VALID_SERVICE'),
    Type.Literal('NOT_VALID_RESOURCE_TYPE'),
    Type.Literal('NOT_VALID_ACCOUNT_ID'),
  ],
  { ref: 'FailedItemReason' },
)

export type FailedItemReason = Static<typeof FailedItemReasonSchema>

export const FailedItemSchema = Type.Object(
  {
    URI: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description: 'The univeral resource indicator (URI) of the resource that failed.',
        }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        FailedItemReasonSchema,
        Type.Any({ description: "The reason the resource's association could not be updated." }),
      ]),
    ),
  },
  {
    ref: 'FailedItem',
    description:
      "Details of a resource that failed when trying to update it's association to a resource set.",
  },
)

export type FailedItem = Static<typeof FailedItemSchema>

export const FailedItemListSchema = Type.Array(FailedItemSchema, { ref: 'FailedItemList' })

export type FailedItemList = Static<typeof FailedItemListSchema>

export const BatchAssociateResourceResponseSchema = Type.Object(
  {
    ResourceSetIdentifier: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
    ]),
    FailedItems: Type.Intersect([
      FailedItemListSchema,
      Type.Any({ description: 'The resources that failed to associate to the resource set.' }),
    ]),
  },
  { ref: 'BatchAssociateResourceResponse' },
)

export type BatchAssociateResourceResponse = Static<typeof BatchAssociateResourceResponseSchema>

export const IdentifierListSchema = Type.Array(IdentifierSchema, { ref: 'IdentifierList' })

export type IdentifierList = Static<typeof IdentifierListSchema>

export const BatchAssociateResourceRequestSchema = Type.Object(
  {
    ResourceSetIdentifier: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
    ]),
    Items: Type.Intersect([
      IdentifierListSchema,
      Type.Any({
        description:
          'The uniform resource identifiers (URIs) of resources that should be associated to the resource set. The URIs must be Amazon Resource Names (ARNs).',
      }),
    ]),
  },
  { ref: 'BatchAssociateResourceRequest' },
)

export type BatchAssociateResourceRequest = Static<typeof BatchAssociateResourceRequestSchema>

export const BatchDisassociateResourceResponseSchema = Type.Object(
  {
    ResourceSetIdentifier: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
    ]),
    FailedItems: Type.Intersect([
      FailedItemListSchema,
      Type.Any({ description: 'The resources that failed to disassociate from the resource set.' }),
    ]),
  },
  { ref: 'BatchDisassociateResourceResponse' },
)

export type BatchDisassociateResourceResponse = Static<
  typeof BatchDisassociateResourceResponseSchema
>

export const BatchDisassociateResourceRequestSchema = Type.Object(
  {
    ResourceSetIdentifier: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
    ]),
    Items: Type.Intersect([
      IdentifierListSchema,
      Type.Any({
        description:
          'The uniform resource identifiers (URI) of resources that should be disassociated from the resource set. The URIs must be Amazon Resource Names (ARNs).',
      }),
    ]),
  },
  { ref: 'BatchDisassociateResourceRequest' },
)

export type BatchDisassociateResourceRequest = Static<typeof BatchDisassociateResourceRequestSchema>

export const ListIdSchema = Type.String({
  ref: 'ListId',
  pattern: '^[a-z0-9A-Z-]{36}$',
  minLength: 36,
  maxLength: 36,
})

export type ListId = Static<typeof ListIdSchema>

export const DeleteAppsListRequestSchema = Type.Object(
  {
    ListId: Type.Intersect([
      ListIdSchema,
      Type.Any({
        description:
          'The ID of the applications list that you want to delete. You can retrieve this ID from <code>PutAppsList</code>, <code>ListAppsLists</code>, and <code>GetAppsList</code>.',
      }),
    ]),
  },
  { ref: 'DeleteAppsListRequest' },
)

export type DeleteAppsListRequest = Static<typeof DeleteAppsListRequestSchema>

export const DeleteNotificationChannelRequestSchema = Type.Object(
  {},
  { ref: 'DeleteNotificationChannelRequest' },
)

export type DeleteNotificationChannelRequest = Static<typeof DeleteNotificationChannelRequestSchema>

export const PolicyIdSchema = Type.String({
  ref: 'PolicyId',
  pattern: '^[a-z0-9A-Z-]{36}$',
  minLength: 36,
  maxLength: 36,
})

export type PolicyId = Static<typeof PolicyIdSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DeletePolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          'The ID of the policy that you want to delete. You can retrieve this ID from <code>PutPolicy</code> and <code>ListPolicies</code>.',
      }),
    ]),
    DeleteAllPolicyResources: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>If <code>True</code>, the request performs cleanup according to the policy type. </p> <p>For WAF and Shield Advanced policies, the cleanup does the following:</p> <ul> <li> <p>Deletes rule groups created by Firewall Manager</p> </li> <li> <p>Removes web ACLs from in-scope resources</p> </li> <li> <p>Deletes web ACLs that contain no rules or rule groups</p> </li> </ul> <p>For security group policies, the cleanup does the following for each security group in the policy:</p> <ul> <li> <p>Disassociates the security group from in-scope resources </p> </li> <li> <p>Deletes the security group if it was created through Firewall Manager and if it's no longer associated with any resources through another policy</p> </li> </ul> <p>After the cleanup, in-scope resources are no longer protected by web ACLs in this policy. Protection of out-of-scope resources remains unchanged. Scope is determined by tags that you create and accounts that you associate with the policy. When creating the policy, if you specify that only resources in specific accounts or with specific tags are in scope of the policy, those accounts and resources are handled by the policy. All others are out of scope. If you don't specify tags or accounts, all resources are in scope. </p>",
        }),
      ]),
    ),
  },
  { ref: 'DeletePolicyRequest' },
)

export type DeletePolicyRequest = Static<typeof DeletePolicyRequestSchema>

export const DeleteProtocolsListRequestSchema = Type.Object(
  {
    ListId: Type.Intersect([
      ListIdSchema,
      Type.Any({
        description:
          'The ID of the protocols list that you want to delete. You can retrieve this ID from <code>PutProtocolsList</code>, <code>ListProtocolsLists</code>, and <code>GetProtocolsLost</code>.',
      }),
    ]),
  },
  { ref: 'DeleteProtocolsListRequest' },
)

export type DeleteProtocolsListRequest = Static<typeof DeleteProtocolsListRequestSchema>

export const Base62IdSchema = Type.String({
  ref: 'Base62Id',
  pattern: '^[a-z0-9A-Z]{22}$',
  minLength: 22,
  maxLength: 22,
})

export type Base62Id = Static<typeof Base62IdSchema>

export const DeleteResourceSetRequestSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      Base62IdSchema,
      Type.Any({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
    ]),
  },
  { ref: 'DeleteResourceSetRequest' },
)

export type DeleteResourceSetRequest = Static<typeof DeleteResourceSetRequestSchema>

export const DisassociateAdminAccountRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateAdminAccountRequest' },
)

export type DisassociateAdminAccountRequest = Static<typeof DisassociateAdminAccountRequestSchema>

export const DisassociateThirdPartyFirewallResponseSchema = Type.Object(
  {
    ThirdPartyFirewallStatus: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallAssociationStatusSchema,
        Type.Any({
          description:
            'The current status for the disassociation of a Firewall Manager administrators account with a third-party firewall.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateThirdPartyFirewallResponse' },
)

export type DisassociateThirdPartyFirewallResponse = Static<
  typeof DisassociateThirdPartyFirewallResponseSchema
>

export const DisassociateThirdPartyFirewallRequestSchema = Type.Object(
  {
    ThirdPartyFirewall: Type.Intersect([
      ThirdPartyFirewallSchema,
      Type.Any({ description: 'The name of the third-party firewall vendor.' }),
    ]),
  },
  { ref: 'DisassociateThirdPartyFirewallRequest' },
)

export type DisassociateThirdPartyFirewallRequest = Static<
  typeof DisassociateThirdPartyFirewallRequestSchema
>

export const AccountRoleStatusSchema = Type.Union(
  [
    Type.Literal('READY'),
    Type.Literal('CREATING'),
    Type.Literal('PENDING_DELETION'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'AccountRoleStatus' },
)

export type AccountRoleStatus = Static<typeof AccountRoleStatusSchema>

export const GetAdminAccountResponseSchema = Type.Object(
  {
    AdminAccount: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description: 'The account that is set as the Firewall Manager default administrator.',
        }),
      ]),
    ),
    RoleStatus: Type.Optional(
      Type.Intersect([
        AccountRoleStatusSchema,
        Type.Any({
          description:
            'The status of the account that you set as the Firewall Manager default administrator.',
        }),
      ]),
    ),
  },
  { ref: 'GetAdminAccountResponse' },
)

export type GetAdminAccountResponse = Static<typeof GetAdminAccountResponseSchema>

export const GetAdminAccountRequestSchema = Type.Object({}, { ref: 'GetAdminAccountRequest' })

export type GetAdminAccountRequest = Static<typeof GetAdminAccountRequestSchema>

export const AccountIdListSchema = Type.Array(AWSAccountIdSchema, { ref: 'AccountIdList' })

export type AccountIdList = Static<typeof AccountIdListSchema>

export const AccountScopeSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({
          description:
            'The list of accounts within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>ExcludeSpecifiedAccounts</code>. If <code>ExcludeSpecifiedAccounts</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all members of the organization except for the accounts in this list. If <code>ExcludeSpecifiedAccounts</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the accounts in this list.',
        }),
      ]),
    ),
    AllAccountsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that indicates if the administrator can apply policies to all accounts within an organization. If true, the administrator can apply policies to all accounts within the organization. You can either enable management of all accounts through this operation, or you can specify a list of accounts to manage in <code>AccountScope$Accounts</code>. You cannot specify both.',
        }),
      ]),
    ),
    ExcludeSpecifiedAccounts: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A boolean value that excludes the accounts in <code>AccountScope$Accounts</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all members of the organization except for the accounts listed in <code>AccountScope$Accounts</code>. You can either specify a list of accounts to exclude by <code>AccountScope$Accounts</code>, or you can enable management of all accounts by <code>AccountScope$AllAccountsEnabled</code>. You cannot specify both.",
        }),
      ]),
    ),
  },
  {
    ref: 'AccountScope',
    description:
      "Configures the accounts within the administrator's Organizations organization that the specified Firewall Manager administrator can apply policies to.",
  },
)

export type AccountScope = Static<typeof AccountScopeSchema>

export const OrganizationalUnitIdSchema = Type.String({
  ref: 'OrganizationalUnitId',
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  minLength: 16,
  maxLength: 68,
})

export type OrganizationalUnitId = Static<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitIdListSchema = Type.Array(OrganizationalUnitIdSchema, {
  ref: 'OrganizationalUnitIdList',
})

export type OrganizationalUnitIdList = Static<typeof OrganizationalUnitIdListSchema>

export const OrganizationalUnitScopeSchema = Type.Object(
  {
    OrganizationalUnits: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdListSchema,
        Type.Any({
          description:
            'The list of OUs within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code>. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs in this list. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the OUs in this list.',
        }),
      ]),
    ),
    AllOrganizationalUnitsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that indicates if the administrator can apply policies to all OUs within an organization. If true, the administrator can manage all OUs within the organization. You can either enable management of all OUs through this operation, or you can specify OUs to manage in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You cannot specify both.',
        }),
      ]),
    ),
    ExcludeSpecifiedOrganizationalUnits: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A boolean value that excludes the OUs in <code>OrganizationalUnitScope$OrganizationalUnits</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs listed in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You can either specify a list of OUs to exclude by <code>OrganizationalUnitScope$OrganizationalUnits</code>, or you can enable management of all OUs by <code>OrganizationalUnitScope$AllOrganizationalUnitsEnabled</code>. You cannot specify both.",
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationalUnitScope',
    description:
      'Defines the Organizations organizational units (OUs) that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
  },
)

export type OrganizationalUnitScope = Static<typeof OrganizationalUnitScopeSchema>

export const AWSRegionSchema = Type.String({
  ref: 'AWSRegion',
  pattern: '^(af|ap|ca|eu|il|me|mx|sa|us|cn|us-gov)-\\w+-\\d+$',
  minLength: 6,
  maxLength: 32,
})

export type AWSRegion = Static<typeof AWSRegionSchema>

export const AWSRegionListSchema = Type.Array(AWSRegionSchema, {
  ref: 'AWSRegionList',
  minItems: 0,
  maxItems: 64,
})

export type AWSRegionList = Static<typeof AWSRegionListSchema>

export const RegionScopeSchema = Type.Object(
  {
    Regions: Type.Optional(
      Type.Intersect([
        AWSRegionListSchema,
        Type.Any({
          description:
            'The Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
        }),
      ]),
    ),
    AllRegionsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Allows the specified Firewall Manager administrator to manage all Amazon Web Services Regions.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegionScope',
    description:
      'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can manage.',
  },
)

export type RegionScope = Static<typeof RegionScopeSchema>

export const SecurityServiceTypeSchema = Type.Union(
  [
    Type.Literal('WAF'),
    Type.Literal('WAFV2'),
    Type.Literal('SHIELD_ADVANCED'),
    Type.Literal('SECURITY_GROUPS_COMMON'),
    Type.Literal('SECURITY_GROUPS_CONTENT_AUDIT'),
    Type.Literal('SECURITY_GROUPS_USAGE_AUDIT'),
    Type.Literal('NETWORK_FIREWALL'),
    Type.Literal('DNS_FIREWALL'),
    Type.Literal('THIRD_PARTY_FIREWALL'),
    Type.Literal('IMPORT_NETWORK_FIREWALL'),
  ],
  { ref: 'SecurityServiceType' },
)

export type SecurityServiceType = Static<typeof SecurityServiceTypeSchema>

export const SecurityServiceTypeListSchema = Type.Array(SecurityServiceTypeSchema, {
  ref: 'SecurityServiceTypeList',
  minItems: 0,
  maxItems: 32,
})

export type SecurityServiceTypeList = Static<typeof SecurityServiceTypeListSchema>

export const PolicyTypeScopeSchema = Type.Object(
  {
    PolicyTypes: Type.Optional(
      Type.Intersect([
        SecurityServiceTypeListSchema,
        Type.Any({
          description:
            'The list of policy types that the specified Firewall Manager administrator can manage.',
        }),
      ]),
    ),
    AllPolicyTypesEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Allows the specified Firewall Manager administrator to manage all Firewall Manager policy types, except for third-party policy types. Third-party policy types can only be managed by the Firewall Manager default administrator.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyTypeScope',
    description:
      'Defines the policy types that the specified Firewall Manager administrator can manage.',
  },
)

export type PolicyTypeScope = Static<typeof PolicyTypeScopeSchema>

export const AdminScopeSchema = Type.Object(
  {
    AccountScope: Type.Optional(
      Type.Intersect([
        AccountScopeSchema,
        Type.Any({
          description:
            'Defines the accounts that the specified Firewall Manager administrator can apply policies to.',
        }),
      ]),
    ),
    OrganizationalUnitScope: Type.Optional(
      Type.Intersect([
        OrganizationalUnitScopeSchema,
        Type.Any({
          description:
            'Defines the Organizations organizational units that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
        }),
      ]),
    ),
    RegionScope: Type.Optional(
      Type.Intersect([
        RegionScopeSchema,
        Type.Any({
          description:
            'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
        }),
      ]),
    ),
    PolicyTypeScope: Type.Optional(
      Type.Intersect([
        PolicyTypeScopeSchema,
        Type.Any({
          description:
            'Defines the Firewall Manager policy types that the specified Firewall Manager administrator can create and manage.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminScope',
    description:
      'Defines the resources that the Firewall Manager administrator can manage. For more information about administrative scope, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
  },
)

export type AdminScope = Static<typeof AdminScopeSchema>

export const OrganizationStatusSchema = Type.Union(
  [
    Type.Literal('ONBOARDING'),
    Type.Literal('ONBOARDING_COMPLETE'),
    Type.Literal('OFFBOARDING'),
    Type.Literal('OFFBOARDING_COMPLETE'),
  ],
  { ref: 'OrganizationStatus' },
)

export type OrganizationStatus = Static<typeof OrganizationStatusSchema>

export const GetAdminScopeResponseSchema = Type.Object(
  {
    AdminScope: Type.Optional(
      Type.Intersect([
        AdminScopeSchema,
        Type.Any({
          description: 'Contains details about the administrative scope of the requested account.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OrganizationStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetAdminScopeResponse' },
)

export type GetAdminScopeResponse = Static<typeof GetAdminScopeResponseSchema>

export const GetAdminScopeRequestSchema = Type.Object(
  {
    AdminAccount: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({ description: 'The administator account that you want to get the details for.' }),
    ]),
  },
  { ref: 'GetAdminScopeRequest' },
)

export type GetAdminScopeRequest = Static<typeof GetAdminScopeRequestSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const UpdateTokenSchema = Type.String({
  ref: 'UpdateToken',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type UpdateToken = Static<typeof UpdateTokenSchema>

export const TimeStampSchema = Type.String({ ref: 'TimeStamp', format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const ProtocolSchema = Type.String({
  ref: 'Protocol',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 20,
})

export type Protocol = Static<typeof ProtocolSchema>

export const IPPortNumberSchema = Type.Integer({ ref: 'IPPortNumber', minimum: 0, maximum: 65535 })

export type IPPortNumber = Static<typeof IPPortNumberSchema>

export const AppSchema = Type.Object(
  {
    AppName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: "The application's name." }),
    ]),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({
        description:
          'The IP protocol name or number. The name can be one of <code>tcp</code>, <code>udp</code>, or <code>icmp</code>. For information on possible numbers, see <a href="https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>.',
      }),
    ]),
    Port: Type.Intersect([
      IPPortNumberSchema,
      Type.Any({ description: "The application's port number, for example <code>80</code>." }),
    ]),
  },
  { ref: 'App', description: 'An individual Firewall Manager application.' },
)

export type App = Static<typeof AppSchema>

export const AppsListSchema = Type.Array(AppSchema, { ref: 'AppsList' })

export type AppsList = Static<typeof AppsListSchema>

export const PreviousAppsListSchema = Type.Record(Type.String(), AppsListSchema, {
  ref: 'PreviousAppsList',
})

export type PreviousAppsList = Static<typeof PreviousAppsListSchema>

export const AppsListDataSchema = Type.Object(
  {
    ListId: Type.Optional(
      Type.Intersect([
        ListIdSchema,
        Type.Any({ description: 'The ID of the Firewall Manager applications list.' }),
      ]),
    ),
    ListName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Firewall Manager applications list.' }),
    ]),
    ListUpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
        }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'The time that the Firewall Manager applications list was created.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'The time that the Firewall Manager applications list was last updated.',
        }),
      ]),
    ),
    AppsList: Type.Intersect([
      AppsListSchema,
      Type.Any({
        description: 'An array of applications in the Firewall Manager applications list.',
      }),
    ]),
    PreviousAppsList: Type.Optional(
      Type.Intersect([
        PreviousAppsListSchema,
        Type.Any({
          description:
            'A map of previous version numbers to their corresponding <code>App</code> object arrays.',
        }),
      ]),
    ),
  },
  { ref: 'AppsListData', description: 'An Firewall Manager applications list.' },
)

export type AppsListData = Static<typeof AppsListDataSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const GetAppsListResponseSchema = Type.Object(
  {
    AppsList: Type.Optional(
      Type.Intersect([
        AppsListDataSchema,
        Type.Any({
          description: 'Information about the specified Firewall Manager applications list.',
        }),
      ]),
    ),
    AppsListArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the applications list.' }),
      ]),
    ),
  },
  { ref: 'GetAppsListResponse' },
)

export type GetAppsListResponse = Static<typeof GetAppsListResponseSchema>

export const GetAppsListRequestSchema = Type.Object(
  {
    ListId: Type.Intersect([
      ListIdSchema,
      Type.Any({
        description:
          'The ID of the Firewall Manager applications list that you want the details for.',
      }),
    ]),
    DefaultList: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
        }),
      ]),
    ),
  },
  { ref: 'GetAppsListRequest' },
)

export type GetAppsListRequest = Static<typeof GetAppsListRequestSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const ViolationReasonSchema = Type.Union(
  [
    Type.Literal('WEB_ACL_MISSING_RULE_GROUP'),
    Type.Literal('RESOURCE_MISSING_WEB_ACL'),
    Type.Literal('RESOURCE_INCORRECT_WEB_ACL'),
    Type.Literal('RESOURCE_MISSING_SHIELD_PROTECTION'),
    Type.Literal('RESOURCE_MISSING_WEB_ACL_OR_SHIELD_PROTECTION'),
    Type.Literal('RESOURCE_MISSING_SECURITY_GROUP'),
    Type.Literal('RESOURCE_VIOLATES_AUDIT_SECURITY_GROUP'),
    Type.Literal('SECURITY_GROUP_UNUSED'),
    Type.Literal('SECURITY_GROUP_REDUNDANT'),
    Type.Literal('FMS_CREATED_SECURITY_GROUP_EDITED'),
    Type.Literal('MISSING_FIREWALL'),
    Type.Literal('MISSING_FIREWALL_SUBNET_IN_AZ'),
    Type.Literal('MISSING_EXPECTED_ROUTE_TABLE'),
    Type.Literal('NETWORK_FIREWALL_POLICY_MODIFIED'),
    Type.Literal('FIREWALL_SUBNET_IS_OUT_OF_SCOPE'),
    Type.Literal('INTERNET_GATEWAY_MISSING_EXPECTED_ROUTE'),
    Type.Literal('FIREWALL_SUBNET_MISSING_EXPECTED_ROUTE'),
    Type.Literal('UNEXPECTED_FIREWALL_ROUTES'),
    Type.Literal('UNEXPECTED_TARGET_GATEWAY_ROUTES'),
    Type.Literal('TRAFFIC_INSPECTION_CROSSES_AZ_BOUNDARY'),
    Type.Literal('INVALID_ROUTE_CONFIGURATION'),
    Type.Literal('MISSING_TARGET_GATEWAY'),
    Type.Literal('INTERNET_TRAFFIC_NOT_INSPECTED'),
    Type.Literal('BLACK_HOLE_ROUTE_DETECTED'),
    Type.Literal('BLACK_HOLE_ROUTE_DETECTED_IN_FIREWALL_SUBNET'),
    Type.Literal('RESOURCE_MISSING_DNS_FIREWALL'),
    Type.Literal('ROUTE_HAS_OUT_OF_SCOPE_ENDPOINT'),
    Type.Literal('FIREWALL_SUBNET_MISSING_VPCE_ENDPOINT'),
  ],
  { ref: 'ViolationReason' },
)

export type ViolationReason = Static<typeof ViolationReasonSchema>

export const ResourceTypeSchema = Type.String({
  ref: 'ResourceType',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const LengthBoundedStringSchema = Type.String({
  ref: 'LengthBoundedString',
  minLength: 0,
  maxLength: 1024,
})

export type LengthBoundedString = Static<typeof LengthBoundedStringSchema>

export const ComplianceViolatorMetadataSchema = Type.Record(
  Type.String(),
  LengthBoundedStringSchema,
  { ref: 'ComplianceViolatorMetadata' },
)

export type ComplianceViolatorMetadata = Static<typeof ComplianceViolatorMetadataSchema>

export const ComplianceViolatorSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The resource ID.' })]),
    ),
    ViolationReason: Type.Optional(
      Type.Intersect([
        ViolationReasonSchema,
        Type.Any({ description: 'The reason that the resource is not protected by the policy.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For example: <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::CloudFront::Distribution</code>, or <code>AWS::NetworkFirewall::FirewallPolicy</code>.',
        }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        ComplianceViolatorMetadataSchema,
        Type.Any({
          description: "Metadata about the resource that doesn't comply with the policy scope.",
        }),
      ]),
    ),
  },
  {
    ref: 'ComplianceViolator',
    description: 'Details of the resource that is not protected by the policy.',
  },
)

export type ComplianceViolator = Static<typeof ComplianceViolatorSchema>

export const ComplianceViolatorsSchema = Type.Array(ComplianceViolatorSchema, {
  ref: 'ComplianceViolators',
})

export type ComplianceViolators = Static<typeof ComplianceViolatorsSchema>

export const DetailedInfoSchema = Type.String({
  ref: 'DetailedInfo',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=,+\\-@]*)$',
  minLength: 1,
  maxLength: 4096,
})

export type DetailedInfo = Static<typeof DetailedInfoSchema>

export const IssueInfoMapSchema = Type.Record(Type.String(), DetailedInfoSchema, {
  ref: 'IssueInfoMap',
})

export type IssueInfoMap = Static<typeof IssueInfoMapSchema>

export const PolicyComplianceDetailSchema = Type.Object(
  {
    PolicyOwner: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description: 'The Amazon Web Services account that created the Firewall Manager policy.',
        }),
      ]),
    ),
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({ description: 'The ID of the Firewall Manager policy.' }),
      ]),
    ),
    MemberAccount: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID.' }),
      ]),
    ),
    Violators: Type.Optional(
      Type.Intersect([
        ComplianceViolatorsSchema,
        Type.Any({
          description:
            "An array of resources that aren't protected by the WAF or Shield Advanced policy or that aren't in compliance with the security group policy.",
        }),
      ]),
    ),
    EvaluationLimitExceeded: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if over 100 resources are noncompliant with the Firewall Manager policy.',
        }),
      ]),
    ),
    ExpiredAt: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'A timestamp that indicates when the returned information should be considered out of date.',
        }),
      ]),
    ),
    IssueInfoMap: Type.Optional(
      Type.Intersect([
        IssueInfoMapSchema,
        Type.Any({
          description:
            'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyComplianceDetail',
    description:
      'Describes the noncompliant resources in a member account for a specific Firewall Manager policy. A maximum of 100 entries are displayed. If more than 100 resources are noncompliant, <code>EvaluationLimitExceeded</code> is set to <code>True</code>.',
  },
)

export type PolicyComplianceDetail = Static<typeof PolicyComplianceDetailSchema>

export const GetComplianceDetailResponseSchema = Type.Object(
  {
    PolicyComplianceDetail: Type.Optional(
      Type.Intersect([
        PolicyComplianceDetailSchema,
        Type.Any({
          description:
            'Information about the resources and the policy that you specified in the <code>GetComplianceDetail</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetComplianceDetailResponse' },
)

export type GetComplianceDetailResponse = Static<typeof GetComplianceDetailResponseSchema>

export const GetComplianceDetailRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          'The ID of the policy that you want to get the details for. <code>PolicyId</code> is returned by <code>PutPolicy</code> and by <code>ListPolicies</code>.',
      }),
    ]),
    MemberAccount: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services account that owns the resources that you want to get the details for.',
      }),
    ]),
  },
  { ref: 'GetComplianceDetailRequest' },
)

export type GetComplianceDetailRequest = Static<typeof GetComplianceDetailRequestSchema>

export const GetNotificationChannelResponseSchema = Type.Object(
  {
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The SNS topic that records Firewall Manager activity. ' }),
      ]),
    ),
    SnsRoleName: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The IAM role that is used by Firewall Manager to record activity to SNS.',
        }),
      ]),
    ),
  },
  { ref: 'GetNotificationChannelResponse' },
)

export type GetNotificationChannelResponse = Static<typeof GetNotificationChannelResponseSchema>

export const GetNotificationChannelRequestSchema = Type.Object(
  {},
  { ref: 'GetNotificationChannelRequest' },
)

export type GetNotificationChannelRequest = Static<typeof GetNotificationChannelRequestSchema>

export const PolicyUpdateTokenSchema = Type.String({
  ref: 'PolicyUpdateToken',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type PolicyUpdateToken = Static<typeof PolicyUpdateTokenSchema>

export const ManagedServiceDataSchema = Type.String({
  ref: 'ManagedServiceData',
  pattern: '^((?!\\\\[nr]).)+',
  minLength: 1,
  maxLength: 10000,
})

export type ManagedServiceData = Static<typeof ManagedServiceDataSchema>

export const FirewallDeploymentModelSchema = Type.Union(
  [Type.Literal('CENTRALIZED'), Type.Literal('DISTRIBUTED')],
  { ref: 'FirewallDeploymentModel' },
)

export type FirewallDeploymentModel = Static<typeof FirewallDeploymentModelSchema>

export const NetworkFirewallPolicySchema = Type.Object(
  {
    FirewallDeploymentModel: Type.Optional(
      Type.Intersect([
        FirewallDeploymentModelSchema,
        Type.Any({
          description:
            'Defines the deployment model to use for the firewall policy. To use a distributed model, set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallPolicy',
    description:
      'Configures the firewall policy deployment model of Network Firewall. For information about Network Firewall deployment models, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/architectures.html">Network Firewall example architectures with routing</a> in the <i>Network Firewall Developer Guide</i>.',
  },
)

export type NetworkFirewallPolicy = Static<typeof NetworkFirewallPolicySchema>

export const ThirdPartyFirewallPolicySchema = Type.Object(
  {
    FirewallDeploymentModel: Type.Optional(
      Type.Intersect([
        FirewallDeploymentModelSchema,
        Type.Any({
          description: 'Defines the deployment model to use for the third-party firewall policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyFirewallPolicy',
    description: 'Configures the deployment model for the third-party firewall.',
  },
)

export type ThirdPartyFirewallPolicy = Static<typeof ThirdPartyFirewallPolicySchema>

export const PolicyOptionSchema = Type.Object(
  {
    NetworkFirewallPolicy: Type.Optional(
      Type.Intersect([
        NetworkFirewallPolicySchema,
        Type.Any({ description: 'Defines the deployment model to use for the firewall policy.' }),
      ]),
    ),
    ThirdPartyFirewallPolicy: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallPolicySchema,
        Type.Any({ description: 'Defines the policy options for a third-party firewall policy.' }),
      ]),
    ),
  },
  {
    ref: 'PolicyOption',
    description:
      "Contains the Network Firewall firewall policy options to configure the policy's deployment model and third-party firewall policy settings.",
  },
)

export type PolicyOption = Static<typeof PolicyOptionSchema>

export const SecurityServicePolicyDataSchema = Type.Object(
  {
    Type: Type.Intersect([
      SecurityServiceTypeSchema,
      Type.Any({
        description:
          'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy. For security group policies, Firewall Manager supports one security group for each common policy and for each content audit policy. This is an adjustable limit that you can increase by contacting Amazon Web Services Support.',
      }),
    ]),
    ManagedServiceData: Type.Optional(
      Type.Intersect([
        ManagedServiceDataSchema,
        Type.Any({
          description:
            '<p>Details about the service that are specific to the service type, in JSON format. </p> <ul> <li> <p>Example: <code>DNS_FIREWALL</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>IMPORT_NETWORK_FIREWALL</code> <code>"{\\"type\\":\\"IMPORT_NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:000000000000:stateless-rulegroup\\/rg1\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:drop\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:pass\\"],\\"networkFirewallStatelessCustomActions\\":[],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:aws-managed:stateful-rulegroup\\/ThreatSignaturesEmergingEventsStrictOrder\\",\\"priority\\":8}],\\"networkFirewallStatefulEngineOptions\\":{\\"ruleOrder\\":\\"STRICT_ORDER\\"},\\"networkFirewallStatefulDefaultActions\\":[\\"aws:drop_strict\\"]}}"</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Centralized deployment model</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}},\\"firewallDeploymentModel\\":{\\"centralizedFirewallDeploymentModel\\":{\\"centralizedFirewallOrchestrationConfig\\":{\\"inspectionVpcIds\\":[{\\"resourceId\\":\\"vpc-1234\\",\\"accountId\\":\\"123456789011\\"}],\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneId\\":null,\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"allowedIPV4CidrList\\":[]}}}}"</code> </p> <p> To use the centralized deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>CENTRALIZED</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"OFF\\"},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p> With automatic Availbility Zone configuration, Firewall Manager chooses which Availability Zones to create the endpoints in. To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration and route management</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"]},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\": \\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\", \\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{ \\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[ \\"10.0.0.0/28\\"]}]} },\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"OFF\\",\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p> With custom Availability Zone configuration, you define which specific Availability Zones to create endpoints in by configuring <code>firewallCreationConfig</code>. To configure the Availability Zones in <code>firewallCreationConfig</code>, specify either the <code>availabilityZoneName</code> or <code>availabilityZoneId</code> parameter, not both parameters. </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration and route management</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"],\\"routeManagementConfig\\":{\\"allowCrossAZTrafficIfNoEndpoint\\":true}},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>THIRD_PARTY_FIREWALL</code> </p> <p> <code>"{ "type":"THIRD_PARTY_FIREWALL", "thirdPartyFirewall":"PALO_ALTO_NETWORKS_CLOUD_NGFW", "thirdPartyFirewallConfig":{ "thirdPartyFirewallPolicyList":["global-1"] }, "firewallDeploymentModel":{ "distributedFirewallDeploymentModel":{ "distributedFirewallOrchestrationConfig":{ "firewallCreationConfig":{ "endpointLocation":{ "availabilityZoneConfigList":[ { "availabilityZoneName":"${AvailabilityZone}" } ] } }, "allowedIPV4CidrList":[ ] } } } }"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> - Security group tag distribution </p> <p> <code>""{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"revertManualSecurityGroupChanges\\":true,\\"exclusiveResourceSecurityGroupManagement\\":false,\\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":false,\\"enableTagDistribution\\":true}""</code> </p> <p> Firewall Manager automatically distributes tags from the primary group to the security groups created by this policy. To use security group tag distribution, you must also set <code>revertManualSecurityGroupChanges</code> to <code>true</code>, otherwise Firewall Manager won\'t be able to create the policy. When you enable <code>revertManualSecurityGroupChanges</code>, Firewall Manager identifies and reports when the security groups created by this policy become non-compliant. </p> <p> Firewall Manager won\'t distrubute system tags added by Amazon Web Services services into the replica security groups. System tags begin with the <code>aws:</code> prefix. </p> </li> <li> <p>Example: Shared VPCs. Apply the preceding policy to resources in shared VPCs as well as to those in VPCs that the account owns </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":true,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_CONTENT_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_CONTENT_AUDIT\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"securityGroupAction\\":{\\"type\\":\\"ALLOW\\"}}"</code> </p> <p>The security group action for content audit can be <code>ALLOW</code> or <code>DENY</code>. For <code>ALLOW</code>, all in-scope security group rules must be within the allowed range of the policy\'s security group rules. For <code>DENY</code>, all in-scope security group rules must not contain a value or a range that matches a rule value or range in the policy security group.</p> </li> <li> <p>Example: <code>SECURITY_GROUPS_USAGE_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_USAGE_AUDIT\\",\\"deleteUnusedSecurityGroups\\":true,\\"coalesceRedundantSecurityGroups\\":true}"</code> </p> </li> <li> <p>Specification for <code>SHIELD_ADVANCED</code> for Amazon CloudFront distributions </p> <p> <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED|IGNORED|DISABLED\\", \\"automaticResponseAction\\":\\"BLOCK|COUNT\\"}, \\"overrideCustomerWebaclClassic\\":true|false}"</code> </p> <p>For example: <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED\\", \\"automaticResponseAction\\":\\"COUNT\\"}}"</code> </p> <p>The default value for <code>automaticResponseStatus</code> is <code>IGNORED</code>. The value for <code>automaticResponseAction</code> is only required when <code>automaticResponseStatus</code> is set to <code>ENABLED</code>. The default value for <code>overrideCustomerWebaclClassic</code> is <code>false</code>.</p> <p>For other resource types that you can protect with a Shield Advanced policy, this <code>ManagedServiceData</code> configuration is an empty string.</p> </li> <li> <p>Example: <code>WAFV2</code> - Account takeover prevention and Bot Control managed rule groups, and rule action override </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesATPRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesATPRuleSet\\":{\\"loginPath\\":\\"/loginpath\\",\\"requestInspection\\":{\\"payloadType\\":\\"FORM_ENCODED|JSON\\",\\"usernameField\\":{\\"identifier\\":\\"/form/username\\"},\\"passwordField\\":{\\"identifier\\":\\"/form/password\\"}}}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true},{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesBotControlRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesBotControlRuleSet\\":{\\"inspectionLevel\\":\\"TARGETED|COMMON\\"}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true,\\"ruleActionOverrides\\":[{\\"name\\":\\"Rule1\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}},{\\"name\\":\\"Rule2\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <ul> <li> <p>Fraud Control account takeover prevention (ATP) - For information about the properties available for <code>AWSManagedRulesATPRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesATPRuleSet.html">AWSManagedRulesATPRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Bot Control - For information about <code>AWSManagedRulesBotControlRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesBotControlRuleSet.html">AWSManagedRulesBotControlRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Rule action overrides - Firewall Manager supports rule action overrides only for managed rule groups. To configure a <code>RuleActionOverrides</code> add the <code>Name</code> of the rule to override, and <code>ActionToUse</code>, which is the new action to use for the rule. For information about using rule action override, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_RuleActionOverride.html">RuleActionOverride</a> in the <i>WAF API Reference</i>.</p> </li> </ul> </li> <li> <p>Example: <code>WAFV2</code> - <code>CAPTCHA</code> and <code>Challenge</code> configs </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true,\\"captchaConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":500}},\\"challengeConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":800}},\\"tokenDomains\\":[\\"google.com\\",\\"amazon.com\\"]}"</code> </p> <p>If you update the policy\'s values for <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code>, Firewall Manager will overwrite your local web ACLs to contain the new value(s). However, if you don\'t update the policy\'s <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code> values, the values in your local web ACLs will remain unchanged. For information about CAPTCHA and Challenge configs, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_CaptchaConfig.html">CaptchaConfig</a> and <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_ChallengeConfig.html">ChallengeConfig</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Example: <code>WAFV2</code> - Firewall Manager support for WAF managed rule group versioning </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":true,\\"version\\":\\"Version_2.0\\",\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesCommonRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[{\\"name\\":\\"NoUserAgent_HEADER\\"}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\":[\\"arn:aws:firehose:us-west-2:12345678912:deliverystream/aws-waf-logs-fms-admin-destination\\"],\\"redactedFields\\":[{\\"redactedFieldType\\":\\"SingleHeader\\",\\"redactedFieldValue\\":\\"Cookies\\"},{\\"redactedFieldType\\":\\"Method\\"}]}}"</code> </p> <p> To use a specific version of a WAF managed rule group in your Firewall Manager policy, you must set <code>versionEnabled</code> to <code>true</code>, and set <code>version</code> to the version you\'d like to use. If you don\'t set <code>versionEnabled</code> to <code>true</code>, or if you omit <code>versionEnabled</code>, then Firewall Manager uses the default version of the WAF managed rule group. </p> </li> <li> <p>Example: <code>WAFV2</code> - Logging configurations </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null, \\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\": {\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\", \\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"} ,\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[], \\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[], \\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\" :null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\" :false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\": [\\"arn:aws:s3:::aws-waf-logs-example-bucket\\"] ,\\"redactedFields\\":[],\\"loggingFilterConfigs\\":{\\"defaultBehavior\\":\\"KEEP\\", \\"filters\\":[{\\"behavior\\":\\"KEEP\\",\\"requirement\\":\\"MEETS_ALL\\", \\"conditions\\":[{\\"actionCondition\\":\\"CAPTCHA\\"},{\\"actionCondition\\": \\"CHALLENGE\\"}, {\\"actionCondition\\":\\"EXCLUDED_AS_COUNT\\"}]}]}},\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <p>Firewall Manager supports Amazon Kinesis Data Firehose and Amazon S3 as the <code>logDestinationConfigs</code> in your <code>loggingConfiguration</code>. For information about WAF logging configurations, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_LoggingConfiguration.html">LoggingConfiguration</a> in the <i>WAF API Reference</i> </p> <p>In the <code>loggingConfiguration</code>, you can specify one <code>logDestinationConfigs</code>. Optionally provide as many as 20 <code>redactedFields</code>. The <code>RedactedFieldType</code> must be one of <code>URI</code>, <code>QUERY_STRING</code>, <code>HEADER</code>, or <code>METHOD</code>.</p> </li> <li> <p>Example: <code>WAF Classic</code> </p> <p> <code>"{\\"type\\": \\"WAF\\", \\"ruleGroups\\": [{\\"id\\":\\"12345678-1bcd-9012-efga-0987654321ab\\", \\"overrideAction\\" : {\\"type\\": \\"COUNT\\"}}], \\"defaultAction\\": {\\"type\\": \\"BLOCK\\"}}"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    PolicyOption: Type.Optional(
      Type.Intersect([
        PolicyOptionSchema,
        Type.Any({
          description:
            'Contains the Network Firewall firewall policy options to configure a centralized deployment model.',
        }),
      ]),
    ),
  },
  {
    ref: 'SecurityServicePolicyData',
    description: 'Details about the security service that is being used to protect the resources.',
  },
)

export type SecurityServicePolicyData = Static<typeof SecurityServicePolicyDataSchema>

export const ResourceTypeListSchema = Type.Array(ResourceTypeSchema, { ref: 'ResourceTypeList' })

export type ResourceTypeList = Static<typeof ResourceTypeListSchema>

export const ResourceTagKeySchema = Type.String({
  ref: 'ResourceTagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type ResourceTagKey = Static<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = Type.String({
  ref: 'ResourceTagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type ResourceTagValue = Static<typeof ResourceTagValueSchema>

export const ResourceTagSchema = Type.Object(
  {
    Key: Type.Intersect([ResourceTagKeySchema, Type.Any({ description: 'The resource tag key.' })]),
    Value: Type.Optional(
      Type.Intersect([
        ResourceTagValueSchema,
        Type.Any({ description: 'The resource tag value.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceTag',
    description:
      'The resource tags that Firewall Manager uses to determine if a particular resource should be included or excluded from the Firewall Manager policy. Tags enable you to categorize your Amazon Web Services resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value. Firewall Manager combines the tags with "AND" so that, if you add more than one tag to a policy scope, a resource must have all the specified tags to be included or excluded. For more information, see <a href="https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/tag-editor.html">Working with Tag Editor</a>.',
  },
)

export type ResourceTag = Static<typeof ResourceTagSchema>

export const ResourceTagsSchema = Type.Array(ResourceTagSchema, {
  ref: 'ResourceTags',
  minItems: 0,
  maxItems: 8,
})

export type ResourceTags = Static<typeof ResourceTagsSchema>

export const CustomerPolicyScopeIdSchema = Type.String({
  ref: 'CustomerPolicyScopeId',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type CustomerPolicyScopeId = Static<typeof CustomerPolicyScopeIdSchema>

export const CustomerPolicyScopeIdListSchema = Type.Array(CustomerPolicyScopeIdSchema, {
  ref: 'CustomerPolicyScopeIdList',
})

export type CustomerPolicyScopeIdList = Static<typeof CustomerPolicyScopeIdListSchema>

export const CustomerPolicyScopeMapSchema = Type.Record(
  Type.String(),
  CustomerPolicyScopeIdListSchema,
  { ref: 'CustomerPolicyScopeMap' },
)

export type CustomerPolicyScopeMap = Static<typeof CustomerPolicyScopeMapSchema>

export const ResourceSetIdsSchema = Type.Array(Base62IdSchema, { ref: 'ResourceSetIds' })

export type ResourceSetIds = Static<typeof ResourceSetIdsSchema>

export const ResourceDescriptionSchema = Type.String({
  ref: 'ResourceDescription',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type ResourceDescription = Static<typeof ResourceDescriptionSchema>

export const CustomerPolicyStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('OUT_OF_ADMIN_SCOPE')],
  { ref: 'CustomerPolicyStatus' },
)

export type CustomerPolicyStatus = Static<typeof CustomerPolicyStatusSchema>

export const PolicySchema = Type.Object(
  {
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({ description: 'The ID of the Firewall Manager policy.' }),
      ]),
    ),
    PolicyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Firewall Manager policy.' }),
    ]),
    PolicyUpdateToken: Type.Optional(
      Type.Intersect([
        PolicyUpdateTokenSchema,
        Type.Any({
          description:
            'A unique identifier for each update to the policy. When issuing a <code>PutPolicy</code> request, the <code>PolicyUpdateToken</code> in the request must match the <code>PolicyUpdateToken</code> of the current policy version. To get the <code>PolicyUpdateToken</code> of the current policy version, use a <code>GetPolicy</code> request.',
        }),
      ]),
    ),
    SecurityServicePolicyData: Type.Intersect([
      SecurityServicePolicyDataSchema,
      Type.Any({
        description:
          'Details about the security service that is being used to protect the resources.',
      }),
    ]),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          '<p>The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. To apply this policy to multiple resource types, specify a resource type of <code>ResourceTypeList</code> and then specify the resource types in a <code>ResourceTypeList</code>.</p> <p>For WAF and Shield Advanced, resource types include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::ElasticLoadBalancing::LoadBalancer</code>, <code>AWS::EC2::EIP</code>, and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.</p>',
      }),
    ]),
    ResourceTypeList: Type.Optional(
      Type.Intersect([
        ResourceTypeListSchema,
        Type.Any({
          description:
            'An array of <code>ResourceType</code> objects. Use this only to specify multiple resource types. To specify a single resource type, use <code>ResourceType</code>.',
        }),
      ]),
    ),
    ResourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagsSchema,
        Type.Any({ description: 'An array of <code>ResourceTag</code> objects.' }),
      ]),
    ),
    ExcludeResourceTags: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'If set to <code>True</code>, resources with the tags that are specified in the <code>ResourceTag</code> array are not in scope of the policy. If set to <code>False</code>, and the <code>ResourceTag</code> array is not null, only resources with the specified tags are in scope of the policy.',
      }),
    ]),
    RemediationEnabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Indicates if the policy should be automatically applied to new resources.',
      }),
    ]),
    DeleteUnusedFMManagedResources: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
        }),
      ]),
    ),
    IncludeMap: Type.Optional(
      Type.Intersect([
        CustomerPolicyScopeMapSchema,
        Type.Any({
          description:
            '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to include in the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    ExcludeMap: Type.Optional(
      Type.Intersect([
        CustomerPolicyScopeMapSchema,
        Type.Any({
          description:
            '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to exclude from the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceSetIds: Type.Optional(
      Type.Intersect([
        ResourceSetIdsSchema,
        Type.Any({
          description: 'The unique identifiers of the resource sets used by the policy.',
        }),
      ]),
    ),
    PolicyDescription: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'The definition of the Network Firewall firewall policy.' }),
      ]),
    ),
    PolicyStatus: Type.Optional(
      Type.Intersect([
        CustomerPolicyStatusSchema,
        Type.Any({
          description:
            "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'Policy', description: 'An Firewall Manager policy.' },
)

export type Policy = Static<typeof PolicySchema>

export const GetPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'Information about the specified Firewall Manager policy.' }),
      ]),
    ),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the specified policy.' }),
      ]),
    ),
  },
  { ref: 'GetPolicyResponse' },
)

export type GetPolicyResponse = Static<typeof GetPolicyResponseSchema>

export const GetPolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description: 'The ID of the Firewall Manager policy that you want the details for.',
      }),
    ]),
  },
  { ref: 'GetPolicyRequest' },
)

export type GetPolicyRequest = Static<typeof GetPolicyRequestSchema>

export const InvalidTypeExceptionSchema = Type.Any({ ref: 'InvalidTypeException' })

export type InvalidTypeException = Static<typeof InvalidTypeExceptionSchema>

export const ProtectionDataSchema = Type.String({ ref: 'ProtectionData' })

export type ProtectionData = Static<typeof ProtectionDataSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 4096,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const GetProtectionStatusResponseSchema = Type.Object(
  {
    AdminAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description: 'The ID of the Firewall Manager administrator account for this policy.',
        }),
      ]),
    ),
    ServiceType: Type.Optional(
      Type.Intersect([
        SecurityServiceTypeSchema,
        Type.Any({
          description:
            'The service type that is protected by the policy. Currently, this is always <code>SHIELD_ADVANCED</code>.',
        }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        ProtectionDataSchema,
        Type.Any({
          description:
            '<p>Details about the attack, including the following:</p> <ul> <li> <p>Attack type</p> </li> <li> <p>Account ID</p> </li> <li> <p>ARN of the resource attacked</p> </li> <li> <p>Start time of the attack</p> </li> <li> <p>End time of the attack (ongoing attacks will not have an end time)</p> </li> </ul> <p>The details are in JSON format. </p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p>If you have more objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more objects, submit another <code>GetProtectionStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.</p> <p>Amazon Web Services SDKs provide auto-pagination that identify <code>NextToken</code> in a response and make subsequent request calls automatically on your behalf. However, this feature is not supported by <code>GetProtectionStatus</code>. You must submit subsequent requests with <code>NextToken</code> using your own processes. </p>',
        }),
      ]),
    ),
  },
  { ref: 'GetProtectionStatusResponse' },
)

export type GetProtectionStatusResponse = Static<typeof GetProtectionStatusResponseSchema>

export const PaginationMaxResultsSchema = Type.Integer({
  ref: 'PaginationMaxResults',
  minimum: 1,
  maximum: 100,
})

export type PaginationMaxResults = Static<typeof PaginationMaxResultsSchema>

export const GetProtectionStatusRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description: 'The ID of the policy for which you want to get the attack information.',
      }),
    ]),
    MemberAccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account that is in scope of the policy that you want to get the details for.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The start of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The end of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response, which you can use to retrieve another group of objects. For the second and subsequent <code>GetProtectionStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of objects.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of objects that you want Firewall Manager to return for this request. If you have more objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'GetProtectionStatusRequest' },
)

export type GetProtectionStatusRequest = Static<typeof GetProtectionStatusRequestSchema>

export const ProtocolsListSchema = Type.Array(ProtocolSchema, { ref: 'ProtocolsList' })

export type ProtocolsList = Static<typeof ProtocolsListSchema>

export const PreviousProtocolsListSchema = Type.Record(Type.String(), ProtocolsListSchema, {
  ref: 'PreviousProtocolsList',
})

export type PreviousProtocolsList = Static<typeof PreviousProtocolsListSchema>

export const ProtocolsListDataSchema = Type.Object(
  {
    ListId: Type.Optional(
      Type.Intersect([
        ListIdSchema,
        Type.Any({ description: 'The ID of the Firewall Manager protocols list.' }),
      ]),
    ),
    ListName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Firewall Manager protocols list.' }),
    ]),
    ListUpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
        }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The time that the Firewall Manager protocols list was created.' }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'The time that the Firewall Manager protocols list was last updated.',
        }),
      ]),
    ),
    ProtocolsList: Type.Intersect([
      ProtocolsListSchema,
      Type.Any({ description: 'An array of protocols in the Firewall Manager protocols list.' }),
    ]),
    PreviousProtocolsList: Type.Optional(
      Type.Intersect([
        PreviousProtocolsListSchema,
        Type.Any({
          description: 'A map of previous version numbers to their corresponding protocol arrays.',
        }),
      ]),
    ),
  },
  { ref: 'ProtocolsListData', description: 'An Firewall Manager protocols list.' },
)

export type ProtocolsListData = Static<typeof ProtocolsListDataSchema>

export const GetProtocolsListResponseSchema = Type.Object(
  {
    ProtocolsList: Type.Optional(
      Type.Intersect([
        ProtocolsListDataSchema,
        Type.Any({
          description: 'Information about the specified Firewall Manager protocols list.',
        }),
      ]),
    ),
    ProtocolsListArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the specified protocols list.',
        }),
      ]),
    ),
  },
  { ref: 'GetProtocolsListResponse' },
)

export type GetProtocolsListResponse = Static<typeof GetProtocolsListResponseSchema>

export const GetProtocolsListRequestSchema = Type.Object(
  {
    ListId: Type.Intersect([
      ListIdSchema,
      Type.Any({
        description: 'The ID of the Firewall Manager protocols list that you want the details for.',
      }),
    ]),
    DefaultList: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
        }),
      ]),
    ),
  },
  { ref: 'GetProtocolsListRequest' },
)

export type GetProtocolsListRequest = Static<typeof GetProtocolsListRequestSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type Description = Static<typeof DescriptionSchema>

export const ResourceSetStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('OUT_OF_ADMIN_SCOPE')],
  { ref: 'ResourceSetStatus' },
)

export type ResourceSetStatus = Static<typeof ResourceSetStatusSchema>

export const ResourceSetSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        Base62IdSchema,
        Type.Any({
          description:
            'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the resource set.' }),
      ]),
    ),
    UpdateToken: Type.Optional(
      Type.Intersect([
        UpdateTokenSchema,
        Type.Any({
          description:
            "<p>An optional token that you can use for optimistic locking. Firewall Manager returns a token to your requests that access the resource set. The token marks the state of the resource set resource at the time of the request. Update tokens are not allowed when creating a resource set. After creation, each subsequent update call to the resource set requires the update token. </p> <p>To make an unconditional change to the resource set, omit the token in your update request. Without the token, Firewall Manager performs your updates regardless of whether the resource set has changed since you last retrieved it.</p> <p>To make a conditional change to the resource set, provide the token in your update request. Firewall Manager uses the token to ensure that the resource set hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the resource set again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
        }),
      ]),
    ),
    ResourceTypeList: Type.Intersect([
      ResourceTypeListSchema,
      Type.Any({
        description:
          'Determines the resources that can be associated to the resource set. Depending on your setting for max results and the number of resource sets, a single call might not return the full list.',
      }),
    ]),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The last time that the resource set was changed.' }),
      ]),
    ),
    ResourceSetStatus: Type.Optional(
      Type.Intersect([
        ResourceSetStatusSchema,
        Type.Any({
          description:
            "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'ResourceSet', description: 'A set of resources to include in a policy.' },
)

export type ResourceSet = Static<typeof ResourceSetSchema>

export const GetResourceSetResponseSchema = Type.Object(
  {
    ResourceSet: Type.Intersect([
      ResourceSetSchema,
      Type.Any({ description: 'Information about the specified resource set.' }),
    ]),
    ResourceSetArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource set.' }),
    ]),
  },
  { ref: 'GetResourceSetResponse' },
)

export type GetResourceSetResponse = Static<typeof GetResourceSetResponseSchema>

export const GetResourceSetRequestSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      Base62IdSchema,
      Type.Any({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
    ]),
  },
  { ref: 'GetResourceSetRequest' },
)

export type GetResourceSetRequest = Static<typeof GetResourceSetRequestSchema>

export const MarketplaceSubscriptionOnboardingStatusSchema = Type.Union(
  [Type.Literal('NO_SUBSCRIPTION'), Type.Literal('NOT_COMPLETE'), Type.Literal('COMPLETE')],
  { ref: 'MarketplaceSubscriptionOnboardingStatus' },
)

export type MarketplaceSubscriptionOnboardingStatus = Static<
  typeof MarketplaceSubscriptionOnboardingStatusSchema
>

export const GetThirdPartyFirewallAssociationStatusResponseSchema = Type.Object(
  {
    ThirdPartyFirewallStatus: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallAssociationStatusSchema,
        Type.Any({
          description:
            "<p>The current status for setting a Firewall Manager policy administrators account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
        }),
      ]),
    ),
    MarketplaceOnboardingStatus: Type.Optional(
      Type.Intersect([
        MarketplaceSubscriptionOnboardingStatusSchema,
        Type.Any({
          description:
            "<p>The status for subscribing to the third-party firewall vendor in the Amazon Web Services Marketplace.</p> <ul> <li> <p> <code>NO_SUBSCRIPTION</code> - The Firewall Manager policy administrator isn't subscribed to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The Firewall Manager policy administrator is in the process of subscribing to the third-party firewall service in the Amazon Web Services Marketplace, but doesn't yet have an active subscription.</p> </li> <li> <p> <code>COMPLETE</code> - The Firewall Manager policy administrator has an active subscription to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'GetThirdPartyFirewallAssociationStatusResponse' },
)

export type GetThirdPartyFirewallAssociationStatusResponse = Static<
  typeof GetThirdPartyFirewallAssociationStatusResponseSchema
>

export const GetThirdPartyFirewallAssociationStatusRequestSchema = Type.Object(
  {
    ThirdPartyFirewall: Type.Intersect([
      ThirdPartyFirewallSchema,
      Type.Any({ description: 'The name of the third-party firewall vendor.' }),
    ]),
  },
  { ref: 'GetThirdPartyFirewallAssociationStatusRequest' },
)

export type GetThirdPartyFirewallAssociationStatusRequest = Static<
  typeof GetThirdPartyFirewallAssociationStatusRequestSchema
>

export const ViolationTargetSchema = Type.String({
  ref: 'ViolationTarget',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type ViolationTarget = Static<typeof ViolationTargetSchema>

export const ReferenceRuleSchema = Type.String({ ref: 'ReferenceRule' })

export type ReferenceRule = Static<typeof ReferenceRuleSchema>

export const TargetViolationReasonSchema = Type.String({
  ref: 'TargetViolationReason',
  pattern: '\\w+',
  minLength: 0,
  maxLength: 256,
})

export type TargetViolationReason = Static<typeof TargetViolationReasonSchema>

export const TargetViolationReasonsSchema = Type.Array(TargetViolationReasonSchema, {
  ref: 'TargetViolationReasons',
})

export type TargetViolationReasons = Static<typeof TargetViolationReasonsSchema>

export const PartialMatchSchema = Type.Object(
  {
    Reference: Type.Optional(
      Type.Intersect([
        ReferenceRuleSchema,
        Type.Any({
          description:
            'The reference rule from the primary security group of the Firewall Manager policy.',
        }),
      ]),
    ),
    TargetViolationReasons: Type.Optional(
      Type.Intersect([
        TargetViolationReasonsSchema,
        Type.Any({ description: 'The violation reason.' }),
      ]),
    ),
  },
  {
    ref: 'PartialMatch',
    description:
      'The reference rule that partially matches the <code>ViolationTarget</code> rule and violation reason.',
  },
)

export type PartialMatch = Static<typeof PartialMatchSchema>

export const PartialMatchesSchema = Type.Array(PartialMatchSchema, { ref: 'PartialMatches' })

export type PartialMatches = Static<typeof PartialMatchesSchema>

export const RemediationActionTypeSchema = Type.Union(
  [Type.Literal('REMOVE'), Type.Literal('MODIFY')],
  { ref: 'RemediationActionType' },
)

export type RemediationActionType = Static<typeof RemediationActionTypeSchema>

export const RemediationActionDescriptionSchema = Type.String({
  ref: 'RemediationActionDescription',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type RemediationActionDescription = Static<typeof RemediationActionDescriptionSchema>

export const CIDRSchema = Type.String({
  ref: 'CIDR',
  pattern: '[a-f0-9:./]+',
  minLength: 0,
  maxLength: 256,
})

export type CIDR = Static<typeof CIDRSchema>

export const SecurityGroupRuleDescriptionSchema = Type.Object(
  {
    IPV4Range: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({ description: 'The IPv4 ranges for the security group rule.' }),
      ]),
    ),
    IPV6Range: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({ description: 'The IPv6 ranges for the security group rule.' }),
      ]),
    ),
    PrefixListId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the prefix list for the security group rule.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description:
            'The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number.',
        }),
      ]),
    ),
    FromPort: Type.Optional(
      Type.Intersect([
        IPPortNumberSchema,
        Type.Any({
          description:
            'The start of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number. A value of <code>-1</code> indicates all ICMP/ICMPv6 types.',
        }),
      ]),
    ),
    ToPort: Type.Optional(
      Type.Intersect([
        IPPortNumberSchema,
        Type.Any({
          description:
            'The end of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code. A value of <code>-1</code> indicates all ICMP/ICMPv6 codes.',
        }),
      ]),
    ),
  },
  {
    ref: 'SecurityGroupRuleDescription',
    description: 'Describes a set of permissions for a security group rule.',
  },
)

export type SecurityGroupRuleDescription = Static<typeof SecurityGroupRuleDescriptionSchema>

export const SecurityGroupRemediationActionSchema = Type.Object(
  {
    RemediationActionType: Type.Optional(
      Type.Intersect([
        RemediationActionTypeSchema,
        Type.Any({ description: 'The remediation action that will be performed.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RemediationActionDescriptionSchema,
        Type.Any({ description: 'Brief description of the action that will be performed.' }),
      ]),
    ),
    RemediationResult: Type.Optional(
      Type.Intersect([
        SecurityGroupRuleDescriptionSchema,
        Type.Any({
          description:
            'The final state of the rule specified in the <code>ViolationTarget</code> after it is remediated.',
        }),
      ]),
    ),
    IsDefaultAction: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates if the current action is the default action.' }),
      ]),
    ),
  },
  {
    ref: 'SecurityGroupRemediationAction',
    description: 'Remediation option for the rule specified in the <code>ViolationTarget</code>.',
  },
)

export type SecurityGroupRemediationAction = Static<typeof SecurityGroupRemediationActionSchema>

export const SecurityGroupRemediationActionsSchema = Type.Array(
  SecurityGroupRemediationActionSchema,
  { ref: 'SecurityGroupRemediationActions' },
)

export type SecurityGroupRemediationActions = Static<typeof SecurityGroupRemediationActionsSchema>

export const AwsVPCSecurityGroupViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'The security group rule that is being evaluated.' }),
      ]),
    ),
    ViolationTargetDescription: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of the security group that violates the policy.' }),
      ]),
    ),
    PartialMatches: Type.Optional(
      Type.Intersect([
        PartialMatchesSchema,
        Type.Any({
          description:
            'List of rules specified in the security group of the Firewall Manager policy that partially match the <code>ViolationTarget</code> rule.',
        }),
      ]),
    ),
    PossibleSecurityGroupRemediationActions: Type.Optional(
      Type.Intersect([
        SecurityGroupRemediationActionsSchema,
        Type.Any({
          description:
            'Remediation options for the rule specified in the <code>ViolationTarget</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsVPCSecurityGroupViolation',
    description:
      'Violation detail for the rule violation in a security group when compared to the primary security group of the Firewall Manager policy.',
  },
)

export type AwsVPCSecurityGroupViolation = Static<typeof AwsVPCSecurityGroupViolationSchema>

export const ResourceIdListSchema = Type.Array(ResourceIdSchema, { ref: 'ResourceIdList' })

export type ResourceIdList = Static<typeof ResourceIdListSchema>

export const AwsEc2NetworkInterfaceViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'The resource ID of the network interface.' }),
      ]),
    ),
    ViolatingSecurityGroups: Type.Optional(
      Type.Intersect([
        ResourceIdListSchema,
        Type.Any({
          description:
            'List of security groups that violate the rules specified in the primary security group of the Firewall Manager policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsEc2NetworkInterfaceViolation',
    description: 'Violation detail for network interfaces associated with an EC2 instance.',
  },
)

export type AwsEc2NetworkInterfaceViolation = Static<typeof AwsEc2NetworkInterfaceViolationSchema>

export const AwsEc2NetworkInterfaceViolationsSchema = Type.Array(
  AwsEc2NetworkInterfaceViolationSchema,
  { ref: 'AwsEc2NetworkInterfaceViolations' },
)

export type AwsEc2NetworkInterfaceViolations = Static<typeof AwsEc2NetworkInterfaceViolationsSchema>

export const AwsEc2InstanceViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'The resource ID of the EC2 instance.' }),
      ]),
    ),
    AwsEc2NetworkInterfaceViolations: Type.Optional(
      Type.Intersect([
        AwsEc2NetworkInterfaceViolationsSchema,
        Type.Any({
          description: 'Violation detail for network interfaces associated with the EC2 instance.',
        }),
      ]),
    ),
  },
  { ref: 'AwsEc2InstanceViolation', description: 'Violation detail for an EC2 instance resource.' },
)

export type AwsEc2InstanceViolation = Static<typeof AwsEc2InstanceViolationSchema>

export const NetworkFirewallMissingFirewallViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({
          description: "The ID of the Network Firewall or VPC resource that's in violation.",
        }),
      ]),
    ),
    VPC: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The resource ID of the VPC associated with a violating subnet.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'The Availability Zone of a violating subnet. ' }),
      ]),
    ),
    TargetViolationReason: Type.Optional(
      Type.Intersect([
        TargetViolationReasonSchema,
        Type.Any({
          description: 'The reason the resource has this violation, if one is available. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallMissingFirewallViolation',
    description:
      "Violation detail for Network Firewall for a subnet that doesn't have a Firewall Manager managed firewall in its VPC. ",
  },
)

export type NetworkFirewallMissingFirewallViolation = Static<
  typeof NetworkFirewallMissingFirewallViolationSchema
>

export const NetworkFirewallMissingSubnetViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({
          description: "The ID of the Network Firewall or VPC resource that's in violation.",
        }),
      ]),
    ),
    VPC: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The resource ID of the VPC associated with a violating subnet.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'The Availability Zone of a violating subnet. ' }),
      ]),
    ),
    TargetViolationReason: Type.Optional(
      Type.Intersect([
        TargetViolationReasonSchema,
        Type.Any({
          description: 'The reason the resource has this violation, if one is available. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallMissingSubnetViolation',
    description:
      "Violation detail for Network Firewall for an Availability Zone that's missing the expected Firewall Manager managed subnet.",
  },
)

export type NetworkFirewallMissingSubnetViolation = Static<
  typeof NetworkFirewallMissingSubnetViolationSchema
>

export const NetworkFirewallMissingExpectedRTViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({
          description: "The ID of the Network Firewall or VPC resource that's in violation.",
        }),
      ]),
    ),
    VPC: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The resource ID of the VPC associated with a violating subnet.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'The Availability Zone of a violating subnet. ' }),
      ]),
    ),
    CurrentRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "The resource ID of the current route table that's associated with the subnet, if one is available.",
        }),
      ]),
    ),
    ExpectedRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The resource ID of the route table that should be associated with the subnet.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallMissingExpectedRTViolation',
    description:
      "Violation detail for Network Firewall for a subnet that's not associated to the expected Firewall Manager managed route table.",
  },
)

export type NetworkFirewallMissingExpectedRTViolation = Static<
  typeof NetworkFirewallMissingExpectedRTViolationSchema
>

export const NetworkFirewallResourceNameSchema = Type.String({
  ref: 'NetworkFirewallResourceName',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export type NetworkFirewallResourceName = Static<typeof NetworkFirewallResourceNameSchema>

export const StatelessRuleGroupPrioritySchema = Type.Integer({
  ref: 'StatelessRuleGroupPriority',
  minimum: 1,
  maximum: 65535,
})

export type StatelessRuleGroupPriority = Static<typeof StatelessRuleGroupPrioritySchema>

export const StatelessRuleGroupSchema = Type.Object(
  {
    RuleGroupName: Type.Optional(
      Type.Intersect([
        NetworkFirewallResourceNameSchema,
        Type.Any({ description: 'The name of the rule group.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The resource ID of the rule group.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        StatelessRuleGroupPrioritySchema,
        Type.Any({
          description:
            'The priority of the rule group. Network Firewall evaluates the stateless rule groups in a firewall policy starting from the lowest priority setting. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StatelessRuleGroup',
    description:
      'Network Firewall stateless rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  },
)

export type StatelessRuleGroup = Static<typeof StatelessRuleGroupSchema>

export const StatelessRuleGroupListSchema = Type.Array(StatelessRuleGroupSchema, {
  ref: 'StatelessRuleGroupList',
})

export type StatelessRuleGroupList = Static<typeof StatelessRuleGroupListSchema>

export const NetworkFirewallActionSchema = Type.String({
  ref: 'NetworkFirewallAction',
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export type NetworkFirewallAction = Static<typeof NetworkFirewallActionSchema>

export const NetworkFirewallActionListSchema = Type.Array(NetworkFirewallActionSchema, {
  ref: 'NetworkFirewallActionList',
})

export type NetworkFirewallActionList = Static<typeof NetworkFirewallActionListSchema>

export const PriorityNumberSchema = Type.Integer({ ref: 'PriorityNumber' })

export type PriorityNumber = Static<typeof PriorityNumberSchema>

export const NetworkFirewallOverrideActionSchema = Type.Literal('DROP_TO_ALERT', {
  ref: 'NetworkFirewallOverrideAction',
})

export type NetworkFirewallOverrideAction = Static<typeof NetworkFirewallOverrideActionSchema>

export const NetworkFirewallStatefulRuleGroupOverrideSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        NetworkFirewallOverrideActionSchema,
        Type.Any({
          description:
            'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallStatefulRuleGroupOverride',
    description:
      'The setting that allows the policy owner to change the behavior of the rule group within a policy.',
  },
)

export type NetworkFirewallStatefulRuleGroupOverride = Static<
  typeof NetworkFirewallStatefulRuleGroupOverrideSchema
>

export const StatefulRuleGroupSchema = Type.Object(
  {
    RuleGroupName: Type.Optional(
      Type.Intersect([
        NetworkFirewallResourceNameSchema,
        Type.Any({ description: 'The name of the rule group.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The resource ID of the rule group.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        PriorityNumberSchema,
        Type.Any({
          description:
            "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single Network Firewall firewall policy. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p> Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy. For information about </p> <p> You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
        }),
      ]),
    ),
    Override: Type.Optional(
      Type.Intersect([
        NetworkFirewallStatefulRuleGroupOverrideSchema,
        Type.Any({
          description:
            'The action that allows the policy owner to override the behavior of the rule group within a policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatefulRuleGroup',
    description:
      'Network Firewall stateful rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  },
)

export type StatefulRuleGroup = Static<typeof StatefulRuleGroupSchema>

export const StatefulRuleGroupListSchema = Type.Array(StatefulRuleGroupSchema, {
  ref: 'StatefulRuleGroupList',
})

export type StatefulRuleGroupList = Static<typeof StatefulRuleGroupListSchema>

export const RuleOrderSchema = Type.Union(
  [Type.Literal('STRICT_ORDER'), Type.Literal('DEFAULT_ACTION_ORDER')],
  { ref: 'RuleOrder' },
)

export type RuleOrder = Static<typeof RuleOrderSchema>

export const StatefulEngineOptionsSchema = Type.Object(
  {
    RuleOrder: Type.Optional(
      Type.Intersect([
        RuleOrderSchema,
        Type.Any({
          description:
            'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatefulEngineOptions',
    description:
      'Configuration settings for the handling of the stateful rule groups in a Network Firewall firewall policy.',
  },
)

export type StatefulEngineOptions = Static<typeof StatefulEngineOptionsSchema>

export const NetworkFirewallPolicyDescriptionSchema = Type.Object(
  {
    StatelessRuleGroups: Type.Optional(
      Type.Intersect([
        StatelessRuleGroupListSchema,
        Type.Any({
          description:
            'The stateless rule groups that are used in the Network Firewall firewall policy. ',
        }),
      ]),
    ),
    StatelessDefaultActions: Type.Optional(
      Type.Intersect([
        NetworkFirewallActionListSchema,
        Type.Any({
          description:
            "The actions to take on packets that don't match any of the stateless rule groups. ",
        }),
      ]),
    ),
    StatelessFragmentDefaultActions: Type.Optional(
      Type.Intersect([
        NetworkFirewallActionListSchema,
        Type.Any({
          description:
            "The actions to take on packet fragments that don't match any of the stateless rule groups. ",
        }),
      ]),
    ),
    StatelessCustomActions: Type.Optional(
      Type.Intersect([
        NetworkFirewallActionListSchema,
        Type.Any({
          description:
            'Names of custom actions that are available for use in the stateless default actions settings.',
        }),
      ]),
    ),
    StatefulRuleGroups: Type.Optional(
      Type.Intersect([
        StatefulRuleGroupListSchema,
        Type.Any({
          description:
            'The stateful rule groups that are used in the Network Firewall firewall policy. ',
        }),
      ]),
    ),
    StatefulDefaultActions: Type.Optional(
      Type.Intersect([
        NetworkFirewallActionListSchema,
        Type.Any({
          description:
            "<p>The default actions to take on a packet that doesn't match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p> Valid values of the stateful default action: </p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul>",
        }),
      ]),
    ),
    StatefulEngineOptions: Type.Optional(
      Type.Intersect([
        StatefulEngineOptionsSchema,
        Type.Any({
          description:
            'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallPolicyDescription',
    description: 'The definition of the Network Firewall firewall policy.',
  },
)

export type NetworkFirewallPolicyDescription = Static<typeof NetworkFirewallPolicyDescriptionSchema>

export const NetworkFirewallPolicyModifiedViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({
          description: "The ID of the Network Firewall or VPC resource that's in violation.",
        }),
      ]),
    ),
    CurrentPolicyDescription: Type.Optional(
      Type.Intersect([
        NetworkFirewallPolicyDescriptionSchema,
        Type.Any({ description: "The policy that's currently in use in the individual account. " }),
      ]),
    ),
    ExpectedPolicyDescription: Type.Optional(
      Type.Intersect([
        NetworkFirewallPolicyDescriptionSchema,
        Type.Any({
          description:
            'The policy that should be in use in the individual account in order to be compliant. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallPolicyModifiedViolation',
    description:
      'Violation detail for Network Firewall for a firewall policy that has a different <a>NetworkFirewallPolicyDescription</a> than is required by the Firewall Manager policy. ',
  },
)

export type NetworkFirewallPolicyModifiedViolation = Static<
  typeof NetworkFirewallPolicyModifiedViolationSchema
>

export const DestinationTypeSchema = Type.Union(
  [Type.Literal('IPV4'), Type.Literal('IPV6'), Type.Literal('PREFIX_LIST')],
  { ref: 'DestinationType' },
)

export type DestinationType = Static<typeof DestinationTypeSchema>

export const TargetTypeSchema = Type.Union(
  [
    Type.Literal('GATEWAY'),
    Type.Literal('CARRIER_GATEWAY'),
    Type.Literal('INSTANCE'),
    Type.Literal('LOCAL_GATEWAY'),
    Type.Literal('NAT_GATEWAY'),
    Type.Literal('NETWORK_INTERFACE'),
    Type.Literal('VPC_ENDPOINT'),
    Type.Literal('VPC_PEERING_CONNECTION'),
    Type.Literal('EGRESS_ONLY_INTERNET_GATEWAY'),
    Type.Literal('TRANSIT_GATEWAY'),
  ],
  { ref: 'TargetType' },
)

export type TargetType = Static<typeof TargetTypeSchema>

export const RouteSchema = Type.Object(
  {
    DestinationType: Type.Optional(
      Type.Intersect([
        DestinationTypeSchema,
        Type.Any({ description: 'The type of destination for the route.' }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({ description: 'The type of target for the route.' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'The destination of the route.' }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([LengthBoundedStringSchema, Type.Any({ description: "The route's target." })]),
    ),
  },
  { ref: 'Route', description: 'Describes a route in a route table.' },
)

export type Route = Static<typeof RouteSchema>

export const RoutesSchema = Type.Array(RouteSchema, { ref: 'Routes' })

export type Routes = Static<typeof RoutesSchema>

export const LengthBoundedStringListSchema = Type.Array(LengthBoundedStringSchema, {
  ref: 'LengthBoundedStringList',
})

export type LengthBoundedStringList = Static<typeof LengthBoundedStringListSchema>

export const ExpectedRouteSchema = Type.Object(
  {
    IpV4Cidr: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({ description: 'Information about the IPv4 CIDR block.' }),
      ]),
    ),
    PrefixListId: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({ description: 'Information about the ID of the prefix list for the route.' }),
      ]),
    ),
    IpV6Cidr: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({ description: 'Information about the IPv6 CIDR block.' }),
      ]),
    ),
    ContributingSubnets: Type.Optional(
      Type.Intersect([
        ResourceIdListSchema,
        Type.Any({ description: 'Information about the contributing subnets.' }),
      ]),
    ),
    AllowedTargets: Type.Optional(
      Type.Intersect([
        LengthBoundedStringListSchema,
        Type.Any({ description: 'Information about the allowed targets.' }),
      ]),
    ),
    RouteTableId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the route table ID.' }),
      ]),
    ),
  },
  { ref: 'ExpectedRoute', description: 'Information about the expected route in the route table.' },
)

export type ExpectedRoute = Static<typeof ExpectedRouteSchema>

export const ExpectedRoutesSchema = Type.Array(ExpectedRouteSchema, { ref: 'ExpectedRoutes' })

export type ExpectedRoutes = Static<typeof ExpectedRoutesSchema>

export const NetworkFirewallInternetTrafficNotInspectedViolationSchema = Type.Object(
  {
    SubnetId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The subnet ID.' })]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'The subnet Availability Zone.' }),
      ]),
    ),
    RouteTableId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the route table ID.' }),
      ]),
    ),
    ViolatingRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The route or routes that are in violation.' }),
      ]),
    ),
    IsRouteTableUsedInDifferentAZ: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Information about whether the route table is used in another Availability Zone.',
        }),
      ]),
    ),
    CurrentFirewallSubnetRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'Information about the subnet route table for the current firewall.',
        }),
      ]),
    ),
    ExpectedFirewallEndpoint: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The expected endpoint for the current firewall.' }),
      ]),
    ),
    FirewallSubnetId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The firewall subnet ID.' })]),
    ),
    ExpectedFirewallSubnetRoutes: Type.Optional(
      Type.Intersect([
        ExpectedRoutesSchema,
        Type.Any({ description: 'The firewall subnet routes that are expected.' }),
      ]),
    ),
    ActualFirewallSubnetRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The actual firewall subnet routes.' }),
      ]),
    ),
    InternetGatewayId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The internet gateway ID.' })]),
    ),
    CurrentInternetGatewayRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The current route table for the internet gateway.' }),
      ]),
    ),
    ExpectedInternetGatewayRoutes: Type.Optional(
      Type.Intersect([
        ExpectedRoutesSchema,
        Type.Any({ description: 'The internet gateway routes that are expected.' }),
      ]),
    ),
    ActualInternetGatewayRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The actual internet gateway routes.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the VPC ID.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallInternetTrafficNotInspectedViolation',
    description:
      "Violation detail for the subnet for which internet traffic that hasn't been inspected.",
  },
)

export type NetworkFirewallInternetTrafficNotInspectedViolation = Static<
  typeof NetworkFirewallInternetTrafficNotInspectedViolationSchema
>

export const NetworkFirewallInvalidRouteConfigurationViolationSchema = Type.Object(
  {
    AffectedSubnets: Type.Optional(
      Type.Intersect([
        ResourceIdListSchema,
        Type.Any({ description: 'The subnets that are affected.' }),
      ]),
    ),
    RouteTableId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The route table ID.' })]),
    ),
    IsRouteTableUsedInDifferentAZ: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Information about whether the route table is used in another Availability Zone.',
        }),
      ]),
    ),
    ViolatingRoute: Type.Optional(
      Type.Intersect([RouteSchema, Type.Any({ description: "The route that's in violation." })]),
    ),
    CurrentFirewallSubnetRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The subnet route table for the current firewall.' }),
      ]),
    ),
    ExpectedFirewallEndpoint: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: "The firewall endpoint that's expected." }),
      ]),
    ),
    ActualFirewallEndpoint: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The actual firewall endpoint.' }),
      ]),
    ),
    ExpectedFirewallSubnetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The expected subnet ID for the firewall.' }),
      ]),
    ),
    ActualFirewallSubnetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The actual subnet ID for the firewall.' }),
      ]),
    ),
    ExpectedFirewallSubnetRoutes: Type.Optional(
      Type.Intersect([
        ExpectedRoutesSchema,
        Type.Any({ description: 'The firewall subnet routes that are expected.' }),
      ]),
    ),
    ActualFirewallSubnetRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The actual firewall subnet routes that are expected.' }),
      ]),
    ),
    InternetGatewayId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The internet gateway ID.' })]),
    ),
    CurrentInternetGatewayRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The route table for the current internet gateway.' }),
      ]),
    ),
    ExpectedInternetGatewayRoutes: Type.Optional(
      Type.Intersect([
        ExpectedRoutesSchema,
        Type.Any({ description: 'The expected routes for the internet gateway.' }),
      ]),
    ),
    ActualInternetGatewayRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The actual internet gateway routes.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the VPC ID.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallInvalidRouteConfigurationViolation',
    description:
      "Violation detail for the improperly configured subnet route. It's possible there is a missing route table route, or a configuration that causes traffic to cross an Availability Zone boundary.",
  },
)

export type NetworkFirewallInvalidRouteConfigurationViolation = Static<
  typeof NetworkFirewallInvalidRouteConfigurationViolationSchema
>

export const NetworkFirewallBlackHoleRouteDetectedViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'The subnet that has an inactive state.' }),
      ]),
    ),
    RouteTableId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the route table ID.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the VPC ID.' }),
      ]),
    ),
    ViolatingRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'Information about the route or routes that are in violation.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallBlackHoleRouteDetectedViolation',
    description:
      'Violation detail for an internet gateway route with an inactive state in the customer subnet route table or Network Firewall subnet route table.',
  },
)

export type NetworkFirewallBlackHoleRouteDetectedViolation = Static<
  typeof NetworkFirewallBlackHoleRouteDetectedViolationSchema
>

export const NetworkFirewallUnexpectedFirewallRoutesViolationSchema = Type.Object(
  {
    FirewallSubnetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The subnet ID for the firewall.' }),
      ]),
    ),
    ViolatingRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The routes that are in violation.' }),
      ]),
    ),
    RouteTableId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the route table.' })]),
    ),
    FirewallEndpoint: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The endpoint of the firewall.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the VPC ID.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallUnexpectedFirewallRoutesViolation',
    description: "Violation detail for an unexpected route that's present in a route table.",
  },
)

export type NetworkFirewallUnexpectedFirewallRoutesViolation = Static<
  typeof NetworkFirewallUnexpectedFirewallRoutesViolationSchema
>

export const NetworkFirewallUnexpectedGatewayRoutesViolationSchema = Type.Object(
  {
    GatewayId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the gateway ID.' }),
      ]),
    ),
    ViolatingRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The routes that are in violation.' }),
      ]),
    ),
    RouteTableId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the route table.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the VPC ID.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallUnexpectedGatewayRoutesViolation',
    description:
      'Violation detail for an unexpected gateway route that’s present in a route table.',
  },
)

export type NetworkFirewallUnexpectedGatewayRoutesViolation = Static<
  typeof NetworkFirewallUnexpectedGatewayRoutesViolationSchema
>

export const NetworkFirewallMissingExpectedRoutesViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'The target of the violation.' }),
      ]),
    ),
    ExpectedRoutes: Type.Optional(
      Type.Intersect([ExpectedRoutesSchema, Type.Any({ description: 'The expected routes.' })]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the VPC ID.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkFirewallMissingExpectedRoutesViolation',
    description: 'Violation detail for an expected route missing in Network Firewall.',
  },
)

export type NetworkFirewallMissingExpectedRoutesViolation = Static<
  typeof NetworkFirewallMissingExpectedRoutesViolationSchema
>

export const DnsRuleGroupPrioritySchema = Type.Integer({
  ref: 'DnsRuleGroupPriority',
  minimum: 0,
  maximum: 10000,
})

export type DnsRuleGroupPriority = Static<typeof DnsRuleGroupPrioritySchema>

export const DnsRuleGroupPrioritiesSchema = Type.Array(DnsRuleGroupPrioritySchema, {
  ref: 'DnsRuleGroupPriorities',
})

export type DnsRuleGroupPriorities = Static<typeof DnsRuleGroupPrioritiesSchema>

export const DnsRuleGroupPriorityConflictViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'Information about the VPC ID. ' }),
      ]),
    ),
    ViolationTargetDescription: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description:
            "A description of the violation that specifies the VPC and the rule group that's already associated with it.",
        }),
      ]),
    ),
    ConflictingPriority: Type.Optional(
      Type.Intersect([
        DnsRuleGroupPrioritySchema,
        Type.Any({ description: 'The priority setting of the two conflicting rule groups.' }),
      ]),
    ),
    ConflictingPolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({
          description:
            "The ID of the Firewall Manager DNS Firewall policy that was already applied to the VPC. This policy contains the rule group that's already associated with the VPC. ",
        }),
      ]),
    ),
    UnavailablePriorities: Type.Optional(
      Type.Intersect([
        DnsRuleGroupPrioritiesSchema,
        Type.Any({
          description:
            "The priorities of rule groups that are already associated with the VPC. To retry your operation, choose priority settings that aren't in this list for the rule groups in your new DNS Firewall policy. ",
        }),
      ]),
    ),
  },
  {
    ref: 'DnsRuleGroupPriorityConflictViolation',
    description:
      "A rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
  },
)

export type DnsRuleGroupPriorityConflictViolation = Static<
  typeof DnsRuleGroupPriorityConflictViolationSchema
>

export const DnsDuplicateRuleGroupViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'Information about the VPC ID. ' }),
      ]),
    ),
    ViolationTargetDescription: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description: 'A description of the violation that specifies the rule group and VPC.',
        }),
      ]),
    ),
  },
  {
    ref: 'DnsDuplicateRuleGroupViolation',
    description:
      "A DNS Firewall rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
  },
)

export type DnsDuplicateRuleGroupViolation = Static<typeof DnsDuplicateRuleGroupViolationSchema>

export const BasicIntegerSchema = Type.Integer({
  ref: 'BasicInteger',
  minimum: -2147483648,
  maximum: 2147483647,
})

export type BasicInteger = Static<typeof BasicIntegerSchema>

export const DnsRuleGroupLimitExceededViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({ description: 'Information about the VPC ID. ' }),
      ]),
    ),
    ViolationTargetDescription: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description: 'A description of the violation that specifies the rule group and VPC.',
        }),
      ]),
    ),
    NumberOfRuleGroupsAlreadyAssociated: Type.Optional(
      Type.Intersect([
        BasicIntegerSchema,
        Type.Any({ description: 'The number of rule groups currently associated with the VPC. ' }),
      ]),
    ),
  },
  {
    ref: 'DnsRuleGroupLimitExceededViolation',
    description:
      'The VPC that Firewall Manager was applying a DNS Fireall policy to reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed due to the limit. ',
  },
)

export type DnsRuleGroupLimitExceededViolation = Static<
  typeof DnsRuleGroupLimitExceededViolationSchema
>

export const ActionTargetSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the remediation target.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of the remediation action target.' }),
      ]),
    ),
  },
  { ref: 'ActionTarget', description: 'Describes a remediation action target.' },
)

export type ActionTarget = Static<typeof ActionTargetSchema>

export const EC2CreateRouteActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of CreateRoute action in Amazon EC2.' }),
      ]),
    ),
    DestinationCidrBlock: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({
          description:
            'Information about the IPv4 CIDR address block used for the destination match.',
        }),
      ]),
    ),
    DestinationPrefixListId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'Information about the ID of a prefix list used for the destination match.',
        }),
      ]),
    ),
    DestinationIpv6CidrBlock: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({ description: 'Information about the IPv6 CIDR block destination.' }),
      ]),
    ),
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        ActionTargetSchema,
        Type.Any({
          description:
            'Information about the ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.',
        }),
      ]),
    ),
    GatewayId: Type.Optional(
      Type.Intersect([
        ActionTargetSchema,
        Type.Any({
          description:
            'Information about the ID of an internet gateway or virtual private gateway attached to your VPC.',
        }),
      ]),
    ),
    RouteTableId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({ description: 'Information about the ID of the route table for the route.' }),
    ]),
  },
  {
    ref: 'EC2CreateRouteAction',
    description: 'Information about the CreateRoute action in Amazon EC2.',
  },
)

export type EC2CreateRouteAction = Static<typeof EC2CreateRouteActionSchema>

export const EC2ReplaceRouteActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of the ReplaceRoute action in Amazon EC2.' }),
      ]),
    ),
    DestinationCidrBlock: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({
          description:
            'Information about the IPv4 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
        }),
      ]),
    ),
    DestinationPrefixListId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the ID of the prefix list for the route.' }),
      ]),
    ),
    DestinationIpv6CidrBlock: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({
          description:
            'Information about the IPv6 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
        }),
      ]),
    ),
    GatewayId: Type.Optional(
      Type.Intersect([
        ActionTargetSchema,
        Type.Any({
          description:
            'Information about the ID of an internet gateway or virtual private gateway.',
        }),
      ]),
    ),
    RouteTableId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({ description: 'Information about the ID of the route table.' }),
    ]),
  },
  {
    ref: 'EC2ReplaceRouteAction',
    description: 'Information about the ReplaceRoute action in Amazon EC2.',
  },
)

export type EC2ReplaceRouteAction = Static<typeof EC2ReplaceRouteActionSchema>

export const EC2DeleteRouteActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of the DeleteRoute action.' }),
      ]),
    ),
    DestinationCidrBlock: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({
          description:
            'Information about the IPv4 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
        }),
      ]),
    ),
    DestinationPrefixListId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'Information about the ID of the prefix list for the route.' }),
      ]),
    ),
    DestinationIpv6CidrBlock: Type.Optional(
      Type.Intersect([
        CIDRSchema,
        Type.Any({
          description:
            'Information about the IPv6 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
        }),
      ]),
    ),
    RouteTableId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({ description: 'Information about the ID of the route table.' }),
    ]),
  },
  {
    ref: 'EC2DeleteRouteAction',
    description: 'Information about the DeleteRoute action in Amazon EC2.',
  },
)

export type EC2DeleteRouteAction = Static<typeof EC2DeleteRouteActionSchema>

export const EC2CopyRouteTableActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description:
            'A description of the copied EC2 route table that is associated with the remediation action.',
        }),
      ]),
    ),
    VpcId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({
        description:
          'The VPC ID of the copied EC2 route table that is associated with the remediation action.',
      }),
    ]),
    RouteTableId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({
        description:
          'The ID of the copied EC2 route table that is associated with the remediation action.',
      }),
    ]),
  },
  {
    ref: 'EC2CopyRouteTableAction',
    description: 'An action that copies the EC2 route table for use in remediation.',
  },
)

export type EC2CopyRouteTableAction = Static<typeof EC2CopyRouteTableActionSchema>

export const EC2ReplaceRouteTableAssociationActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description: 'A description of the ReplaceRouteTableAssociation action in Amazon EC2.',
        }),
      ]),
    ),
    AssociationId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({ description: 'Information about the association ID.' }),
    ]),
    RouteTableId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({
        description:
          'Information about the ID of the new route table to associate with the subnet.',
      }),
    ]),
  },
  {
    ref: 'EC2ReplaceRouteTableAssociationAction',
    description: 'Information about the ReplaceRouteTableAssociation action in Amazon EC2.',
  },
)

export type EC2ReplaceRouteTableAssociationAction = Static<
  typeof EC2ReplaceRouteTableAssociationActionSchema
>

export const EC2AssociateRouteTableActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description:
            'A description of the EC2 route table that is associated with the remediation action.',
        }),
      ]),
    ),
    RouteTableId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({
        description:
          'The ID of the EC2 route table that is associated with the remediation action.',
      }),
    ]),
    SubnetId: Type.Optional(
      Type.Intersect([
        ActionTargetSchema,
        Type.Any({
          description:
            'The ID of the subnet for the EC2 route table that is associated with the remediation action.',
        }),
      ]),
    ),
    GatewayId: Type.Optional(
      Type.Intersect([
        ActionTargetSchema,
        Type.Any({
          description:
            'The ID of the gateway to be used with the EC2 route table that is associated with the remediation action.',
        }),
      ]),
    ),
  },
  {
    ref: 'EC2AssociateRouteTableAction',
    description:
      'The action of associating an EC2 resource, such as a subnet or internet gateway, with a route table.',
  },
)

export type EC2AssociateRouteTableAction = Static<typeof EC2AssociateRouteTableActionSchema>

export const EC2CreateRouteTableActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of the CreateRouteTable action.' }),
      ]),
    ),
    VpcId: Type.Intersect([
      ActionTargetSchema,
      Type.Any({ description: 'Information about the ID of a VPC.' }),
    ]),
  },
  {
    ref: 'EC2CreateRouteTableAction',
    description: 'Information about the CreateRouteTable action in Amazon EC2.',
  },
)

export type EC2CreateRouteTableAction = Static<typeof EC2CreateRouteTableActionSchema>

export const FMSPolicyUpdateFirewallCreationConfigActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'Describes the remedial action.' }),
      ]),
    ),
    FirewallCreationConfig: Type.Optional(
      Type.Intersect([
        ManagedServiceDataSchema,
        Type.Any({
          description:
            'A <code>FirewallCreationConfig</code> that you can copy into your current policy\'s <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_SecurityServicePolicyData.html">SecurityServiceData</a> in order to remedy scope violations.',
        }),
      ]),
    ),
  },
  {
    ref: 'FMSPolicyUpdateFirewallCreationConfigAction',
    description:
      "Contains information about the actions that you can take to remediate scope violations caused by your policy's <code>FirewallCreationConfig</code>. <code>FirewallCreationConfig</code> is an optional configuration that you can use to choose which Availability Zones Firewall Manager creates Network Firewall endpoints in.",
  },
)

export type FMSPolicyUpdateFirewallCreationConfigAction = Static<
  typeof FMSPolicyUpdateFirewallCreationConfigActionSchema
>

export const RemediationActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of a remediation action.' }),
      ]),
    ),
    EC2CreateRouteAction: Type.Optional(
      Type.Intersect([
        EC2CreateRouteActionSchema,
        Type.Any({
          description: 'Information about the CreateRoute action in the Amazon EC2 API.',
        }),
      ]),
    ),
    EC2ReplaceRouteAction: Type.Optional(
      Type.Intersect([
        EC2ReplaceRouteActionSchema,
        Type.Any({
          description: 'Information about the ReplaceRoute action in the Amazon EC2 API.',
        }),
      ]),
    ),
    EC2DeleteRouteAction: Type.Optional(
      Type.Intersect([
        EC2DeleteRouteActionSchema,
        Type.Any({
          description: 'Information about the DeleteRoute action in the Amazon EC2 API.',
        }),
      ]),
    ),
    EC2CopyRouteTableAction: Type.Optional(
      Type.Intersect([
        EC2CopyRouteTableActionSchema,
        Type.Any({
          description: 'Information about the CopyRouteTable action in the Amazon EC2 API.',
        }),
      ]),
    ),
    EC2ReplaceRouteTableAssociationAction: Type.Optional(
      Type.Intersect([
        EC2ReplaceRouteTableAssociationActionSchema,
        Type.Any({
          description:
            'Information about the ReplaceRouteTableAssociation action in the Amazon EC2 API.',
        }),
      ]),
    ),
    EC2AssociateRouteTableAction: Type.Optional(
      Type.Intersect([
        EC2AssociateRouteTableActionSchema,
        Type.Any({
          description: 'Information about the AssociateRouteTable action in the Amazon EC2 API.',
        }),
      ]),
    ),
    EC2CreateRouteTableAction: Type.Optional(
      Type.Intersect([
        EC2CreateRouteTableActionSchema,
        Type.Any({
          description: 'Information about the CreateRouteTable action in the Amazon EC2 API.',
        }),
      ]),
    ),
    FMSPolicyUpdateFirewallCreationConfigAction: Type.Optional(
      Type.Intersect([
        FMSPolicyUpdateFirewallCreationConfigActionSchema,
        Type.Any({
          description: 'The remedial action to take when updating a firewall configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemediationAction',
    description: 'Information about an individual action you can take to remediate a violation.',
  },
)

export type RemediationAction = Static<typeof RemediationActionSchema>

export const RemediationActionWithOrderSchema = Type.Object(
  {
    RemediationAction: Type.Optional(
      Type.Intersect([
        RemediationActionSchema,
        Type.Any({
          description: 'Information about an action you can take to remediate a violation.',
        }),
      ]),
    ),
    Order: Type.Optional(
      Type.Intersect([
        BasicIntegerSchema,
        Type.Any({ description: 'The order of the remediation actions in the list.' }),
      ]),
    ),
  },
  {
    ref: 'RemediationActionWithOrder',
    description: 'An ordered list of actions you can take to remediate a violation.',
  },
)

export type RemediationActionWithOrder = Static<typeof RemediationActionWithOrderSchema>

export const OrderedRemediationActionsSchema = Type.Array(RemediationActionWithOrderSchema, {
  ref: 'OrderedRemediationActions',
})

export type OrderedRemediationActions = Static<typeof OrderedRemediationActionsSchema>

export const PossibleRemediationActionSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of the list of remediation actions.' }),
      ]),
    ),
    OrderedRemediationActions: Type.Intersect([
      OrderedRemediationActionsSchema,
      Type.Any({ description: 'The ordered list of remediation actions.' }),
    ]),
    IsDefaultAction: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Information about whether an action is taken by default.' }),
      ]),
    ),
  },
  { ref: 'PossibleRemediationAction', description: 'A list of remediation actions.' },
)

export type PossibleRemediationAction = Static<typeof PossibleRemediationActionSchema>

export const PossibleRemediationActionListSchema = Type.Array(PossibleRemediationActionSchema, {
  ref: 'PossibleRemediationActionList',
})

export type PossibleRemediationActionList = Static<typeof PossibleRemediationActionListSchema>

export const PossibleRemediationActionsSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'A description of the possible remediation actions list.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        PossibleRemediationActionListSchema,
        Type.Any({ description: 'Information about the actions.' }),
      ]),
    ),
  },
  {
    ref: 'PossibleRemediationActions',
    description:
      'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
  },
)

export type PossibleRemediationActions = Static<typeof PossibleRemediationActionsSchema>

export const FirewallSubnetIsOutOfScopeViolationSchema = Type.Object(
  {
    FirewallSubnetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the firewall subnet that violates the policy scope.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The VPC ID of the firewall subnet that violates the policy scope.',
        }),
      ]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description:
            'The Availability Zone of the firewall subnet that violates the policy scope.',
        }),
      ]),
    ),
    SubnetAvailabilityZoneId: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description:
            'The Availability Zone ID of the firewall subnet that violates the policy scope.',
        }),
      ]),
    ),
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The VPC endpoint ID of the firewall subnet that violates the policy scope.',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallSubnetIsOutOfScopeViolation',
    description: 'Contains details about the firewall subnet that violates the policy scope.',
  },
)

export type FirewallSubnetIsOutOfScopeViolation = Static<
  typeof FirewallSubnetIsOutOfScopeViolationSchema
>

export const RouteHasOutOfScopeEndpointViolationSchema = Type.Object(
  {
    SubnetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID of the subnet associated with the route that violates the policy scope.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The VPC ID of the route that violates the policy scope.' }),
      ]),
    ),
    RouteTableId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The ID of the route table.' })]),
    ),
    ViolatingRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The list of routes that violate the route table.' }),
      ]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: "The subnet's Availability Zone." }),
      ]),
    ),
    SubnetAvailabilityZoneId: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: "The ID of the subnet's Availability Zone." }),
      ]),
    ),
    CurrentFirewallSubnetRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The route table associated with the current firewall subnet.' }),
      ]),
    ),
    FirewallSubnetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the firewall subnet.' }),
      ]),
    ),
    FirewallSubnetRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({ description: 'The list of firewall subnet routes.' }),
      ]),
    ),
    InternetGatewayId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The ID of the Internet Gateway.' }),
      ]),
    ),
    CurrentInternetGatewayRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The current route table associated with the Internet Gateway.' }),
      ]),
    ),
    InternetGatewayRoutes: Type.Optional(
      Type.Intersect([
        RoutesSchema,
        Type.Any({
          description: 'The routes in the route table associated with the Internet Gateway.',
        }),
      ]),
    ),
  },
  {
    ref: 'RouteHasOutOfScopeEndpointViolation',
    description: 'Contains details about the route endpoint that violates the policy scope.',
  },
)

export type RouteHasOutOfScopeEndpointViolation = Static<
  typeof RouteHasOutOfScopeEndpointViolationSchema
>

export const ThirdPartyFirewallMissingFirewallViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({
          description: "The ID of the third-party firewall that's causing the violation.",
        }),
      ]),
    ),
    VPC: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The resource ID of the VPC associated with a third-party firewall.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description:
            "The Availability Zone of the third-party firewall that's causing the violation.",
        }),
      ]),
    ),
    TargetViolationReason: Type.Optional(
      Type.Intersect([
        TargetViolationReasonSchema,
        Type.Any({
          description:
            'The reason the resource is causing this violation, if a reason is available.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyFirewallMissingFirewallViolation',
    description:
      "The violation details about a third-party firewall's subnet that doesn't have a Firewall Manager managed firewall in its VPC.",
  },
)

export type ThirdPartyFirewallMissingFirewallViolation = Static<
  typeof ThirdPartyFirewallMissingFirewallViolationSchema
>

export const ThirdPartyFirewallMissingSubnetViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({
          description:
            "The ID of the third-party firewall or VPC resource that's causing the violation.",
        }),
      ]),
    ),
    VPC: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "The resource ID of the VPC associated with a subnet that's causing the violation.",
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description: "The Availability Zone of a subnet that's causing the violation.",
        }),
      ]),
    ),
    TargetViolationReason: Type.Optional(
      Type.Intersect([
        TargetViolationReasonSchema,
        Type.Any({
          description:
            'The reason the resource is causing the violation, if a reason is available.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyFirewallMissingSubnetViolation',
    description:
      "The violation details for a third-party firewall for an Availability Zone that's missing the Firewall Manager managed subnet.",
  },
)

export type ThirdPartyFirewallMissingSubnetViolation = Static<
  typeof ThirdPartyFirewallMissingSubnetViolationSchema
>

export const ThirdPartyFirewallMissingExpectedRouteTableViolationSchema = Type.Object(
  {
    ViolationTarget: Type.Optional(
      Type.Intersect([
        ViolationTargetSchema,
        Type.Any({
          description:
            "The ID of the third-party firewall or VPC resource that's causing the violation.",
        }),
      ]),
    ),
    VPC: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "The resource ID of the VPC associated with a fireawll subnet that's causing the violation.",
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({
          description: "The Availability Zone of the firewall subnet that's causing the violation.",
        }),
      ]),
    ),
    CurrentRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            "The resource ID of the current route table that's associated with the subnet, if one is available.",
        }),
      ]),
    ),
    ExpectedRouteTable: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The resource ID of the route table that should be associated with the subnet.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyFirewallMissingExpectedRouteTableViolation',
    description:
      "The violation details for a third-party firewall that's not associated with an Firewall Manager managed route table.",
  },
)

export type ThirdPartyFirewallMissingExpectedRouteTableViolation = Static<
  typeof ThirdPartyFirewallMissingExpectedRouteTableViolationSchema
>

export const FirewallSubnetMissingVPCEndpointViolationSchema = Type.Object(
  {
    FirewallSubnetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID of the firewall that this VPC endpoint is associated with.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The resource ID of the VPC associated with the deleted VPC subnet.',
        }),
      ]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'The name of the Availability Zone of the deleted VPC subnet.' }),
      ]),
    ),
    SubnetAvailabilityZoneId: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'The ID of the Availability Zone of the deleted VPC subnet.' }),
      ]),
    ),
  },
  {
    ref: 'FirewallSubnetMissingVPCEndpointViolation',
    description:
      "The violation details for a firewall subnet's VPC endpoint that's deleted or missing.",
  },
)

export type FirewallSubnetMissingVPCEndpointViolation = Static<
  typeof FirewallSubnetMissingVPCEndpointViolationSchema
>

export const ResourceViolationSchema = Type.Object(
  {
    AwsVPCSecurityGroupViolation: Type.Optional(
      Type.Intersect([
        AwsVPCSecurityGroupViolationSchema,
        Type.Any({ description: 'Violation detail for security groups.' }),
      ]),
    ),
    AwsEc2NetworkInterfaceViolation: Type.Optional(
      Type.Intersect([
        AwsEc2NetworkInterfaceViolationSchema,
        Type.Any({ description: 'Violation detail for a network interface.' }),
      ]),
    ),
    AwsEc2InstanceViolation: Type.Optional(
      Type.Intersect([
        AwsEc2InstanceViolationSchema,
        Type.Any({ description: 'Violation detail for an EC2 instance.' }),
      ]),
    ),
    NetworkFirewallMissingFirewallViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallMissingFirewallViolationSchema,
        Type.Any({
          description:
            'Violation detail for an Network Firewall policy that indicates that a subnet has no Firewall Manager managed firewall in its VPC. ',
        }),
      ]),
    ),
    NetworkFirewallMissingSubnetViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallMissingSubnetViolationSchema,
        Type.Any({
          description:
            'Violation detail for an Network Firewall policy that indicates that an Availability Zone is missing the expected Firewall Manager managed subnet.',
        }),
      ]),
    ),
    NetworkFirewallMissingExpectedRTViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallMissingExpectedRTViolationSchema,
        Type.Any({
          description:
            'Violation detail for an Network Firewall policy that indicates that a subnet is not associated with the expected Firewall Manager managed route table. ',
        }),
      ]),
    ),
    NetworkFirewallPolicyModifiedViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallPolicyModifiedViolationSchema,
        Type.Any({
          description:
            'Violation detail for an Network Firewall policy that indicates that a firewall policy in an individual account has been modified in a way that makes it noncompliant. For example, the individual account owner might have deleted a rule group, changed the priority of a stateless rule group, or changed a policy default action.',
        }),
      ]),
    ),
    NetworkFirewallInternetTrafficNotInspectedViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallInternetTrafficNotInspectedViolationSchema,
        Type.Any({
          description:
            "Violation detail for the subnet for which internet traffic hasn't been inspected.",
        }),
      ]),
    ),
    NetworkFirewallInvalidRouteConfigurationViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallInvalidRouteConfigurationViolationSchema,
        Type.Any({ description: 'The route configuration is invalid.' }),
      ]),
    ),
    NetworkFirewallBlackHoleRouteDetectedViolation: Type.Optional(
      NetworkFirewallBlackHoleRouteDetectedViolationSchema,
    ),
    NetworkFirewallUnexpectedFirewallRoutesViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallUnexpectedFirewallRoutesViolationSchema,
        Type.Any({ description: "There's an unexpected firewall route." }),
      ]),
    ),
    NetworkFirewallUnexpectedGatewayRoutesViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallUnexpectedGatewayRoutesViolationSchema,
        Type.Any({ description: "There's an unexpected gateway route." }),
      ]),
    ),
    NetworkFirewallMissingExpectedRoutesViolation: Type.Optional(
      Type.Intersect([
        NetworkFirewallMissingExpectedRoutesViolationSchema,
        Type.Any({ description: 'Expected routes are missing from Network Firewall.' }),
      ]),
    ),
    DnsRuleGroupPriorityConflictViolation: Type.Optional(
      Type.Intersect([
        DnsRuleGroupPriorityConflictViolationSchema,
        Type.Any({
          description:
            "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
        }),
      ]),
    ),
    DnsDuplicateRuleGroupViolation: Type.Optional(
      Type.Intersect([
        DnsDuplicateRuleGroupViolationSchema,
        Type.Any({
          description:
            "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
        }),
      ]),
    ),
    DnsRuleGroupLimitExceededViolation: Type.Optional(
      Type.Intersect([
        DnsRuleGroupLimitExceededViolationSchema,
        Type.Any({
          description:
            'Violation detail for a DNS Firewall policy that indicates that the VPC reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed. ',
        }),
      ]),
    ),
    PossibleRemediationActions: Type.Optional(
      Type.Intersect([
        PossibleRemediationActionsSchema,
        Type.Any({
          description:
            'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
        }),
      ]),
    ),
    FirewallSubnetIsOutOfScopeViolation: Type.Optional(
      Type.Intersect([
        FirewallSubnetIsOutOfScopeViolationSchema,
        Type.Any({
          description: 'Contains details about the firewall subnet that violates the policy scope.',
        }),
      ]),
    ),
    RouteHasOutOfScopeEndpointViolation: Type.Optional(
      Type.Intersect([
        RouteHasOutOfScopeEndpointViolationSchema,
        Type.Any({
          description: 'Contains details about the route endpoint that violates the policy scope.',
        }),
      ]),
    ),
    ThirdPartyFirewallMissingFirewallViolation: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallMissingFirewallViolationSchema,
        Type.Any({
          description: "The violation details for a third-party firewall that's been deleted.",
        }),
      ]),
    ),
    ThirdPartyFirewallMissingSubnetViolation: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallMissingSubnetViolationSchema,
        Type.Any({
          description:
            "The violation details for a third-party firewall's subnet that's been deleted.",
        }),
      ]),
    ),
    ThirdPartyFirewallMissingExpectedRouteTableViolation: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallMissingExpectedRouteTableViolationSchema,
        Type.Any({
          description:
            'The violation details for a third-party firewall that has the Firewall Manager managed route table that was associated with the third-party firewall has been deleted.',
        }),
      ]),
    ),
    FirewallSubnetMissingVPCEndpointViolation: Type.Optional(
      Type.Intersect([
        FirewallSubnetMissingVPCEndpointViolationSchema,
        Type.Any({
          description:
            "The violation details for a third-party firewall's VPC endpoint subnet that was deleted.",
        }),
      ]),
    ),
  },
  { ref: 'ResourceViolation', description: 'Violation detail based on resource type.' },
)

export type ResourceViolation = Static<typeof ResourceViolationSchema>

export const ResourceViolationsSchema = Type.Array(ResourceViolationSchema, {
  ref: 'ResourceViolations',
})

export type ResourceViolations = Static<typeof ResourceViolationsSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive. ',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A collection of key:value pairs associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ViolationDetailSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          'The ID of the Firewall Manager policy that the violation details were requested for.',
      }),
    ]),
    MemberAccount: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services account that the violation details were requested for.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The resource ID that the violation details were requested for.' }),
    ]),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The resource type that the violation details were requested for.' }),
    ]),
    ResourceViolations: Type.Intersect([
      ResourceViolationsSchema,
      Type.Any({ description: 'List of violations for the requested resource.' }),
    ]),
    ResourceTags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The <code>ResourceTag</code> objects associated with the resource.',
        }),
      ]),
    ),
    ResourceDescription: Type.Optional(
      Type.Intersect([
        LengthBoundedStringSchema,
        Type.Any({ description: 'Brief description for the requested resource.' }),
      ]),
    ),
  },
  {
    ref: 'ViolationDetail',
    description:
      'Violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.',
  },
)

export type ViolationDetail = Static<typeof ViolationDetailSchema>

export const GetViolationDetailsResponseSchema = Type.Object(
  {
    ViolationDetail: Type.Optional(
      Type.Intersect([
        ViolationDetailSchema,
        Type.Any({ description: 'Violation detail for a resource.' }),
      ]),
    ),
  },
  { ref: 'GetViolationDetailsResponse' },
)

export type GetViolationDetailsResponse = Static<typeof GetViolationDetailsResponseSchema>

export const GetViolationDetailsRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          'The ID of the Firewall Manager policy that you want the details for. This currently only supports security group content audit policies.',
      }),
    ]),
    MemberAccount: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({
        description: 'The Amazon Web Services account ID that you want the details for.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the resource that has violations.' }),
    ]),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. Supported resource types are: <code>AWS::EC2::Instance</code>, <code>AWS::EC2::NetworkInterface</code>, <code>AWS::EC2::SecurityGroup</code>, <code>AWS::NetworkFirewall::FirewallPolicy</code>, and <code>AWS::EC2::Subnet</code>. ',
      }),
    ]),
  },
  { ref: 'GetViolationDetailsRequest' },
)

export type GetViolationDetailsRequest = Static<typeof GetViolationDetailsRequestSchema>

export const AdminAccountSummarySchema = Type.Object(
  {
    AdminAccount: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            "The Amazon Web Services account ID of the Firewall Manager administrator's account.",
        }),
      ]),
    ),
    DefaultAdmin: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that indicates if the administrator is the default administrator. If true, then this is the default administrator account. The default administrator can manage third-party firewalls and has full administrative scope. There is only one default administrator account per organization. For information about Firewall Manager default administrator accounts, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OrganizationStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminAccountSummary',
    description:
      'Contains high level information about the Firewall Manager administrator account.',
  },
)

export type AdminAccountSummary = Static<typeof AdminAccountSummarySchema>

export const AdminAccountSummaryListSchema = Type.Array(AdminAccountSummarySchema, {
  ref: 'AdminAccountSummaryList',
})

export type AdminAccountSummaryList = Static<typeof AdminAccountSummaryListSchema>

export const ListAdminAccountsForOrganizationResponseSchema = Type.Object(
  {
    AdminAccounts: Type.Optional(
      Type.Intersect([
        AdminAccountSummaryListSchema,
        Type.Any({
          description:
            'A list of Firewall Manager administrator accounts within the organization that were onboarded as administrators by <a>AssociateAdminAccount</a> or <a>PutAdminAccount</a>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListAdminAccountsForOrganizationResponse' },
)

export type ListAdminAccountsForOrganizationResponse = Static<
  typeof ListAdminAccountsForOrganizationResponseSchema
>

export const ListAdminAccountsForOrganizationRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListAdminAccountsForOrganizationRequest' },
)

export type ListAdminAccountsForOrganizationRequest = Static<
  typeof ListAdminAccountsForOrganizationRequestSchema
>

export const ListAdminsManagingAccountResponseSchema = Type.Object(
  {
    AdminAccounts: Type.Optional(
      Type.Intersect([
        AccountIdListSchema,
        Type.Any({
          description:
            'The list of accounts who manage member accounts within their <a>AdminScope</a>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListAdminsManagingAccountResponse' },
)

export type ListAdminsManagingAccountResponse = Static<
  typeof ListAdminsManagingAccountResponseSchema
>

export const ListAdminsManagingAccountRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListAdminsManagingAccountRequest' },
)

export type ListAdminsManagingAccountRequest = Static<typeof ListAdminsManagingAccountRequestSchema>

export const AppsListDataSummarySchema = Type.Object(
  {
    ListArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the applications list.' }),
      ]),
    ),
    ListId: Type.Optional(
      Type.Intersect([ListIdSchema, Type.Any({ description: 'The ID of the applications list.' })]),
    ),
    ListName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the applications list.' }),
      ]),
    ),
    AppsList: Type.Optional(
      Type.Intersect([
        AppsListSchema,
        Type.Any({
          description:
            'An array of <code>App</code> objects in the Firewall Manager applications list.',
        }),
      ]),
    ),
  },
  { ref: 'AppsListDataSummary', description: 'Details of the Firewall Manager applications list.' },
)

export type AppsListDataSummary = Static<typeof AppsListDataSummarySchema>

export const AppsListsDataSchema = Type.Array(AppsListDataSummarySchema, { ref: 'AppsListsData' })

export type AppsListsData = Static<typeof AppsListsDataSchema>

export const ListAppsListsResponseSchema = Type.Object(
  {
    AppsLists: Type.Optional(
      Type.Intersect([
        AppsListsDataSchema,
        Type.Any({ description: 'An array of <code>AppsListDataSummary</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListAppsListsResponse' },
)

export type ListAppsListsResponse = Static<typeof ListAppsListsResponseSchema>

export const ListAppsListsRequestSchema = Type.Object(
  {
    DefaultLists: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
        }),
      ]),
    ),
    MaxResults: Type.Intersect([
      PaginationMaxResultsSchema,
      Type.Any({
        description:
          "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
      }),
    ]),
  },
  { ref: 'ListAppsListsRequest' },
)

export type ListAppsListsRequest = Static<typeof ListAppsListsRequestSchema>

export const PolicyComplianceStatusTypeSchema = Type.Union(
  [Type.Literal('COMPLIANT'), Type.Literal('NON_COMPLIANT')],
  { ref: 'PolicyComplianceStatusType' },
)

export type PolicyComplianceStatusType = Static<typeof PolicyComplianceStatusTypeSchema>

export const ResourceCountSchema = Type.Integer({ ref: 'ResourceCount', minimum: 0 })

export type ResourceCount = Static<typeof ResourceCountSchema>

export const EvaluationResultSchema = Type.Object(
  {
    ComplianceStatus: Type.Optional(
      Type.Intersect([
        PolicyComplianceStatusTypeSchema,
        Type.Any({
          description:
            "Describes an Amazon Web Services account's compliance with the Firewall Manager policy.",
        }),
      ]),
    ),
    ViolatorCount: Type.Optional(
      Type.Intersect([
        ResourceCountSchema,
        Type.Any({
          description:
            "The number of resources that are noncompliant with the specified policy. For WAF and Shield Advanced policies, a resource is considered noncompliant if it is not associated with the policy. For security group policies, a resource is considered noncompliant if it doesn't comply with the rules of the policy and remediation is disabled or not possible.",
        }),
      ]),
    ),
    EvaluationLimitExceeded: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates that over 100 resources are noncompliant with the Firewall Manager policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationResult',
    description:
      "Describes the compliance status for the account. An account is considered noncompliant if it includes resources that are not protected by the specified policy or that don't comply with the policy.",
  },
)

export type EvaluationResult = Static<typeof EvaluationResultSchema>

export const EvaluationResultsSchema = Type.Array(EvaluationResultSchema, {
  ref: 'EvaluationResults',
})

export type EvaluationResults = Static<typeof EvaluationResultsSchema>

export const PolicyComplianceStatusSchema = Type.Object(
  {
    PolicyOwner: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description: 'The Amazon Web Services account that created the Firewall Manager policy.',
        }),
      ]),
    ),
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({ description: 'The ID of the Firewall Manager policy.' }),
      ]),
    ),
    PolicyName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Firewall Manager policy.' }),
      ]),
    ),
    MemberAccount: Type.Optional(
      Type.Intersect([AWSAccountIdSchema, Type.Any({ description: 'The member account ID.' })]),
    ),
    EvaluationResults: Type.Optional(
      Type.Intersect([
        EvaluationResultsSchema,
        Type.Any({ description: 'An array of <code>EvaluationResult</code> objects.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description: 'Timestamp of the last update to the <code>EvaluationResult</code> objects.',
        }),
      ]),
    ),
    IssueInfoMap: Type.Optional(
      Type.Intersect([
        IssueInfoMapSchema,
        Type.Any({
          description:
            'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyComplianceStatus',
    description:
      'Indicates whether the account is compliant with the specified policy. An account is considered noncompliant if it includes resources that are not protected by the policy, for WAF and Shield Advanced policies, or that are noncompliant with the policy, for security group policies.',
  },
)

export type PolicyComplianceStatus = Static<typeof PolicyComplianceStatusSchema>

export const PolicyComplianceStatusListSchema = Type.Array(PolicyComplianceStatusSchema, {
  ref: 'PolicyComplianceStatusList',
})

export type PolicyComplianceStatusList = Static<typeof PolicyComplianceStatusListSchema>

export const ListComplianceStatusResponseSchema = Type.Object(
  {
    PolicyComplianceStatusList: Type.Optional(
      Type.Intersect([
        PolicyComplianceStatusListSchema,
        Type.Any({ description: 'An array of <code>PolicyComplianceStatus</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you have more <code>PolicyComplianceStatus</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicyComplianceStatus</code> objects, submit another <code>ListComplianceStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListComplianceStatusResponse' },
)

export type ListComplianceStatusResponse = Static<typeof ListComplianceStatusResponseSchema>

export const ListComplianceStatusRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description: 'The ID of the Firewall Manager policy that you want the details for.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicyComplianceStatus</code> objects. For the second and subsequent <code>ListComplianceStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicyComplianceStatus</code> objects.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of <code>PolicyComplianceStatus</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicyComplianceStatus</code> objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListComplianceStatusRequest' },
)

export type ListComplianceStatusRequest = Static<typeof ListComplianceStatusRequestSchema>

export const DiscoveredResourceSchema = Type.Object(
  {
    URI: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description: 'The universal resource identifier (URI) of the discovered resource.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID associated with the discovered resource.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the discovered resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the discovered resource.' }),
      ]),
    ),
  },
  {
    ref: 'DiscoveredResource',
    description:
      "A resource in the organization that's available to be associated with a Firewall Manager resource set.",
  },
)

export type DiscoveredResource = Static<typeof DiscoveredResourceSchema>

export const DiscoveredResourceListSchema = Type.Array(DiscoveredResourceSchema, {
  ref: 'DiscoveredResourceList',
})

export type DiscoveredResourceList = Static<typeof DiscoveredResourceListSchema>

export const ListDiscoveredResourcesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        DiscoveredResourceListSchema,
        Type.Any({ description: 'Details of the resources that were discovered.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListDiscoveredResourcesResponse' },
)

export type ListDiscoveredResourcesResponse = Static<typeof ListDiscoveredResourcesResponseSchema>

export const AWSAccountIdListSchema = Type.Array(AWSAccountIdSchema, { ref: 'AWSAccountIdList' })

export type AWSAccountIdList = Static<typeof AWSAccountIdListSchema>

export const ListDiscoveredResourcesRequestSchema = Type.Object(
  {
    MemberAccountIds: Type.Intersect([
      AWSAccountIdListSchema,
      Type.Any({
        description:
          'The Amazon Web Services account IDs to discover resources in. Only one account is supported per request. The account must be a member of your organization.',
      }),
    ]),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The type of resources to discover.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListDiscoveredResourcesRequest' },
)

export type ListDiscoveredResourcesRequest = Static<typeof ListDiscoveredResourcesRequestSchema>

export const MemberAccountsSchema = Type.Array(AWSAccountIdSchema, { ref: 'MemberAccounts' })

export type MemberAccounts = Static<typeof MemberAccountsSchema>

export const ListMemberAccountsResponseSchema = Type.Object(
  {
    MemberAccounts: Type.Optional(
      Type.Intersect([MemberAccountsSchema, Type.Any({ description: 'An array of account IDs.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you have more member account IDs than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more IDs, submit another <code>ListMemberAccounts</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListMemberAccountsResponse' },
)

export type ListMemberAccountsResponse = Static<typeof ListMemberAccountsResponseSchema>

export const ListMemberAccountsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more account IDs than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of IDs. For the second and subsequent <code>ListMemberAccountsRequest</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of member account IDs.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of member account IDs that you want Firewall Manager to return for this request. If you have more IDs than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of member account IDs.',
        }),
      ]),
    ),
  },
  { ref: 'ListMemberAccountsRequest' },
)

export type ListMemberAccountsRequest = Static<typeof ListMemberAccountsRequestSchema>

export const PolicySummarySchema = Type.Object(
  {
    PolicyArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the specified policy.' }),
      ]),
    ),
    PolicyId: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({ description: 'The ID of the specified policy.' }),
      ]),
    ),
    PolicyName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the specified policy.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For WAF and Shield Advanced, examples include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code> and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.',
        }),
      ]),
    ),
    SecurityServiceType: Type.Optional(
      Type.Intersect([
        SecurityServiceTypeSchema,
        Type.Any({
          description:
            'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy.',
        }),
      ]),
    ),
    RemediationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates if the policy should be automatically applied to new resources.',
        }),
      ]),
    ),
    DeleteUnusedFMManagedResources: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
        }),
      ]),
    ),
    PolicyStatus: Type.Optional(
      Type.Intersect([
        CustomerPolicyStatusSchema,
        Type.Any({
          description:
            "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'PolicySummary', description: 'Details of the Firewall Manager policy. ' },
)

export type PolicySummary = Static<typeof PolicySummarySchema>

export const PolicySummaryListSchema = Type.Array(PolicySummarySchema, { ref: 'PolicySummaryList' })

export type PolicySummaryList = Static<typeof PolicySummaryListSchema>

export const ListPoliciesResponseSchema = Type.Object(
  {
    PolicyList: Type.Optional(
      Type.Intersect([
        PolicySummaryListSchema,
        Type.Any({ description: 'An array of <code>PolicySummary</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you have more <code>PolicySummary</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicySummary</code> objects, submit another <code>ListPolicies</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListPoliciesResponse' },
)

export type ListPoliciesResponse = Static<typeof ListPoliciesResponseSchema>

export const ListPoliciesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicySummary</code> objects. For the second and subsequent <code>ListPolicies</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicySummary</code> objects.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of <code>PolicySummary</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicySummary</code> objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListPoliciesRequest' },
)

export type ListPoliciesRequest = Static<typeof ListPoliciesRequestSchema>

export const ProtocolsListDataSummarySchema = Type.Object(
  {
    ListArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the specified protocols list.',
        }),
      ]),
    ),
    ListId: Type.Optional(
      Type.Intersect([
        ListIdSchema,
        Type.Any({ description: 'The ID of the specified protocols list.' }),
      ]),
    ),
    ListName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the specified protocols list.' }),
      ]),
    ),
    ProtocolsList: Type.Optional(
      Type.Intersect([
        ProtocolsListSchema,
        Type.Any({ description: 'An array of protocols in the Firewall Manager protocols list.' }),
      ]),
    ),
  },
  {
    ref: 'ProtocolsListDataSummary',
    description: 'Details of the Firewall Manager protocols list.',
  },
)

export type ProtocolsListDataSummary = Static<typeof ProtocolsListDataSummarySchema>

export const ProtocolsListsDataSchema = Type.Array(ProtocolsListDataSummarySchema, {
  ref: 'ProtocolsListsData',
})

export type ProtocolsListsData = Static<typeof ProtocolsListsDataSchema>

export const ListProtocolsListsResponseSchema = Type.Object(
  {
    ProtocolsLists: Type.Optional(
      Type.Intersect([
        ProtocolsListsDataSchema,
        Type.Any({ description: 'An array of <code>ProtocolsListDataSummary</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListProtocolsListsResponse' },
)

export type ListProtocolsListsResponse = Static<typeof ListProtocolsListsResponseSchema>

export const ListProtocolsListsRequestSchema = Type.Object(
  {
    DefaultLists: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
        }),
      ]),
    ),
    MaxResults: Type.Intersect([
      PaginationMaxResultsSchema,
      Type.Any({
        description:
          "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
      }),
    ]),
  },
  { ref: 'ListProtocolsListsRequest' },
)

export type ListProtocolsListsRequest = Static<typeof ListProtocolsListsRequestSchema>

export const ResourceSchema = Type.Object(
  {
    URI: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: "The resource's universal resource indicator (URI)." }),
    ]),
    AccountId: Type.Optional(
      Type.Intersect([
        AWSAccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID that the associated resource belongs to.',
        }),
      ]),
    ),
  },
  {
    ref: 'Resource',
    description: 'Details of a resource that is associated to an Firewall Manager resource set.',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourceListSchema = Type.Array(ResourceSchema, { ref: 'ResourceList' })

export type ResourceList = Static<typeof ResourceListSchema>

export const ListResourceSetResourcesResponseSchema = Type.Object(
  {
    Items: Type.Intersect([
      ResourceListSchema,
      Type.Any({
        description: "An array of the associated resources' uniform resource identifiers (URI).",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceSetResourcesResponse' },
)

export type ListResourceSetResourcesResponse = Static<typeof ListResourceSetResourcesResponseSchema>

export const ListResourceSetResourcesRequestSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceSetResourcesRequest' },
)

export type ListResourceSetResourcesRequest = Static<typeof ListResourceSetResourcesRequestSchema>

export const ResourceSetSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        Base62IdSchema,
        Type.Any({
          description:
            'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the resource set.' }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The last time that the resource set was changed.' }),
      ]),
    ),
    ResourceSetStatus: Type.Optional(
      Type.Intersect([
        ResourceSetStatusSchema,
        Type.Any({
          description:
            "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'ResourceSetSummary', description: 'Summarizes the resource sets used in a policy.' },
)

export type ResourceSetSummary = Static<typeof ResourceSetSummarySchema>

export const ResourceSetSummaryListSchema = Type.Array(ResourceSetSummarySchema, {
  ref: 'ResourceSetSummaryList',
})

export type ResourceSetSummaryList = Static<typeof ResourceSetSummaryListSchema>

export const ListResourceSetsResponseSchema = Type.Object(
  {
    ResourceSets: Type.Optional(
      Type.Intersect([
        ResourceSetSummaryListSchema,
        Type.Any({ description: 'An array of <code>ResourceSetSummary</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceSetsResponse' },
)

export type ListResourceSetsResponse = Static<typeof ListResourceSetsResponseSchema>

export const ListResourceSetsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PaginationMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceSetsRequest' },
)

export type ListResourceSetsRequest = Static<typeof ListResourceSetsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const FirewallPolicyIdSchema = Type.String({
  ref: 'FirewallPolicyId',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type FirewallPolicyId = Static<typeof FirewallPolicyIdSchema>

export const FirewallPolicyNameSchema = Type.String({
  ref: 'FirewallPolicyName',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export type FirewallPolicyName = Static<typeof FirewallPolicyNameSchema>

export const ThirdPartyFirewallFirewallPolicySchema = Type.Object(
  {
    FirewallPolicyId: Type.Optional(
      Type.Intersect([
        FirewallPolicyIdSchema,
        Type.Any({ description: 'The ID of the specified firewall policy.' }),
      ]),
    ),
    FirewallPolicyName: Type.Optional(
      Type.Intersect([
        FirewallPolicyNameSchema,
        Type.Any({ description: 'The name of the specified firewall policy.' }),
      ]),
    ),
  },
  {
    ref: 'ThirdPartyFirewallFirewallPolicy',
    description: "Configures the third-party firewall's firewall policy.",
  },
)

export type ThirdPartyFirewallFirewallPolicy = Static<typeof ThirdPartyFirewallFirewallPolicySchema>

export const ThirdPartyFirewallFirewallPoliciesSchema = Type.Array(
  ThirdPartyFirewallFirewallPolicySchema,
  { ref: 'ThirdPartyFirewallFirewallPolicies' },
)

export type ThirdPartyFirewallFirewallPolicies = Static<
  typeof ThirdPartyFirewallFirewallPoliciesSchema
>

export const ListThirdPartyFirewallFirewallPoliciesResponseSchema = Type.Object(
  {
    ThirdPartyFirewallFirewallPolicies: Type.Optional(
      Type.Intersect([
        ThirdPartyFirewallFirewallPoliciesSchema,
        Type.Any({
          description:
            'A list that contains one <code>ThirdPartyFirewallFirewallPolicies</code> element for each third-party firewall policies that the specified third-party firewall vendor is associated with. Each <code>ThirdPartyFirewallFirewallPolicies</code> element contains the firewall policy name and ID.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The value that you will use for <code>NextToken</code> in the next <code>ListThirdPartyFirewallFirewallPolicies</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'ListThirdPartyFirewallFirewallPoliciesResponse' },
)

export type ListThirdPartyFirewallFirewallPoliciesResponse = Static<
  typeof ListThirdPartyFirewallFirewallPoliciesResponseSchema
>

export const ListThirdPartyFirewallFirewallPoliciesRequestSchema = Type.Object(
  {
    ThirdPartyFirewall: Type.Intersect([
      ThirdPartyFirewallSchema,
      Type.Any({ description: 'The name of the third-party firewall vendor.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            "<p>If the previous response included a <code>NextToken</code> element, the specified third-party firewall vendor is associated with more third-party firewall policies. To get more third-party firewall policies, submit another <code>ListThirdPartyFirewallFirewallPoliciesRequest</code> request.</p> <p> For the value of <code>NextToken</code>, specify the value of <code>NextToken</code> from the previous response. If the previous response didn't include a <code>NextToken</code> element, there are no more third-party firewall policies to get. </p>",
        }),
      ]),
    ),
    MaxResults: Type.Intersect([
      PaginationMaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of third-party firewall policies that you want Firewall Manager to return. If the specified third-party firewall vendor is associated with more than <code>MaxResults</code> firewall policies, the response includes a <code>NextToken</code> element. <code>NextToken</code> contains an encrypted token that identifies the first third-party firewall policies that Firewall Manager will return if you submit another request.',
      }),
    ]),
  },
  { ref: 'ListThirdPartyFirewallFirewallPoliciesRequest' },
)

export type ListThirdPartyFirewallFirewallPoliciesRequest = Static<
  typeof ListThirdPartyFirewallFirewallPoliciesRequestSchema
>

export const PutAdminAccountRequestSchema = Type.Object(
  {
    AdminAccount: Type.Intersect([
      AWSAccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services account ID to add as an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by <a>AssociateAdminAccount</a>. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>.',
      }),
    ]),
    AdminScope: Type.Optional(
      Type.Intersect([
        AdminScopeSchema,
        Type.Any({
          description:
            'Configures the resources that the specified Firewall Manager administrator can manage. As a best practice, set the administrative scope according to the principles of least privilege. Only grant the administrator the specific resources or permissions that they need to perform the duties of their role.',
        }),
      ]),
    ),
  },
  { ref: 'PutAdminAccountRequest' },
)

export type PutAdminAccountRequest = Static<typeof PutAdminAccountRequestSchema>

export const PutAppsListResponseSchema = Type.Object(
  {
    AppsList: Type.Optional(
      Type.Intersect([
        AppsListDataSchema,
        Type.Any({ description: 'The details of the Firewall Manager applications list.' }),
      ]),
    ),
    AppsListArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the applications list.' }),
      ]),
    ),
  },
  { ref: 'PutAppsListResponse' },
)

export type PutAppsListResponse = Static<typeof PutAppsListResponseSchema>

export const PutAppsListRequestSchema = Type.Object(
  {
    AppsList: Type.Intersect([
      AppsListDataSchema,
      Type.Any({
        description: 'The details of the Firewall Manager applications list to be created.',
      }),
    ]),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the resource.' }),
      ]),
    ),
  },
  { ref: 'PutAppsListRequest' },
)

export type PutAppsListRequest = Static<typeof PutAppsListRequestSchema>

export const PutNotificationChannelRequestSchema = Type.Object(
  {
    SnsTopicArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the SNS topic that collects notifications from Firewall Manager.',
      }),
    ]),
    SnsRoleName: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that allows Amazon SNS to record Firewall Manager activity. ',
      }),
    ]),
  },
  { ref: 'PutNotificationChannelRequest' },
)

export type PutNotificationChannelRequest = Static<typeof PutNotificationChannelRequestSchema>

export const PutPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'The details of the Firewall Manager policy.' }),
      ]),
    ),
    PolicyArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
      ]),
    ),
  },
  { ref: 'PutPolicyResponse' },
)

export type PutPolicyResponse = Static<typeof PutPolicyResponseSchema>

export const PutPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({ description: 'The details of the Firewall Manager policy to be created.' }),
    ]),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to add to the Amazon Web Services resource.' }),
      ]),
    ),
  },
  { ref: 'PutPolicyRequest' },
)

export type PutPolicyRequest = Static<typeof PutPolicyRequestSchema>

export const PutProtocolsListResponseSchema = Type.Object(
  {
    ProtocolsList: Type.Optional(
      Type.Intersect([
        ProtocolsListDataSchema,
        Type.Any({ description: 'The details of the Firewall Manager protocols list.' }),
      ]),
    ),
    ProtocolsListArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the protocols list.' }),
      ]),
    ),
  },
  { ref: 'PutProtocolsListResponse' },
)

export type PutProtocolsListResponse = Static<typeof PutProtocolsListResponseSchema>

export const PutProtocolsListRequestSchema = Type.Object(
  {
    ProtocolsList: Type.Intersect([
      ProtocolsListDataSchema,
      Type.Any({
        description: 'The details of the Firewall Manager protocols list to be created.',
      }),
    ]),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the resource.' }),
      ]),
    ),
  },
  { ref: 'PutProtocolsListRequest' },
)

export type PutProtocolsListRequest = Static<typeof PutProtocolsListRequestSchema>

export const PutResourceSetResponseSchema = Type.Object(
  {
    ResourceSet: Type.Intersect([
      ResourceSetSchema,
      Type.Any({ description: 'Details about the resource set.' }),
    ]),
    ResourceSetArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource set.' }),
    ]),
  },
  { ref: 'PutResourceSetResponse' },
)

export type PutResourceSetResponse = Static<typeof PutResourceSetResponseSchema>

export const PutResourceSetRequestSchema = Type.Object(
  {
    ResourceSet: Type.Intersect([
      ResourceSetSchema,
      Type.Any({ description: 'Details about the resource set to be created or updated.&gt;' }),
    ]),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Retrieves the tags associated with the specified resource set. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
        }),
      ]),
    ),
  },
  { ref: 'PutResourceSetRequest' },
)

export type PutResourceSetRequest = Static<typeof PutResourceSetRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      }),
    ]),
    TagList: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The keys of the tags to remove from the resource. ' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const CustomerPolicyScopeIdTypeSchema = Type.Union(
  [Type.Literal('ACCOUNT'), Type.Literal('ORG_UNIT')],
  { ref: 'CustomerPolicyScopeIdType' },
)

export type CustomerPolicyScopeIdType = Static<typeof CustomerPolicyScopeIdTypeSchema>

export const DependentServiceNameSchema = Type.Union(
  [
    Type.Literal('AWSCONFIG'),
    Type.Literal('AWSWAF'),
    Type.Literal('AWSSHIELD_ADVANCED'),
    Type.Literal('AWSVPC'),
  ],
  { ref: 'DependentServiceName' },
)

export type DependentServiceName = Static<typeof DependentServiceNameSchema>

export const PreviousListVersionSchema = Type.String({
  ref: 'PreviousListVersion',
  pattern: '^\\d{1,2}$',
  minLength: 1,
  maxLength: 2,
})

export type PreviousListVersion = Static<typeof PreviousListVersionSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
