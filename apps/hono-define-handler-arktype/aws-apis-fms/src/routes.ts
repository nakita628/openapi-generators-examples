import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AWSAccountIdSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AWSAccountId = typeof AWSAccountIdSchema.infer

export const AssociateAdminAccountRequestSchema = type({
  AdminAccount: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID to associate with Firewall Manager as the Firewall Manager default administrator account. This account must be a member account of the organization in Organizations whose resources you want to protect. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>. ',
    ),
  ),
})

export type AssociateAdminAccountRequest = typeof AssociateAdminAccountRequestSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ThirdPartyFirewallAssociationStatusSchema = type(
  "'ONBOARDING' | 'ONBOARD_COMPLETE' | 'OFFBOARDING' | 'OFFBOARD_COMPLETE' | 'NOT_EXIST'",
)

export type ThirdPartyFirewallAssociationStatus =
  typeof ThirdPartyFirewallAssociationStatusSchema.infer

export const AssociateThirdPartyFirewallResponseSchema = type({
  'ThirdPartyFirewallStatus?': type(ThirdPartyFirewallAssociationStatusSchema).and(
    type('unknown').describe(
      "<p>The current status for setting a Firewall Manager policy administrator's account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
    ),
  ),
})

export type AssociateThirdPartyFirewallResponse =
  typeof AssociateThirdPartyFirewallResponseSchema.infer

export const ThirdPartyFirewallSchema = type(
  "'PALO_ALTO_NETWORKS_CLOUD_NGFW' | 'FORTIGATE_CLOUD_NATIVE_FIREWALL'",
)

export type ThirdPartyFirewall = typeof ThirdPartyFirewallSchema.infer

export const AssociateThirdPartyFirewallRequestSchema = type({
  ThirdPartyFirewall: type(ThirdPartyFirewallSchema).and(
    type('unknown').describe('The name of the third-party firewall vendor.'),
  ),
})

export type AssociateThirdPartyFirewallRequest =
  typeof AssociateThirdPartyFirewallRequestSchema.infer

export const IdentifierSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Identifier = typeof IdentifierSchema.infer

export const FailedItemReasonSchema = type(
  "'NOT_VALID_ARN' | 'NOT_VALID_PARTITION' | 'NOT_VALID_REGION' | 'NOT_VALID_SERVICE' | 'NOT_VALID_RESOURCE_TYPE' | 'NOT_VALID_ACCOUNT_ID'",
)

export type FailedItemReason = typeof FailedItemReasonSchema.infer

export const FailedItemSchema = type({
  'URI?': type(IdentifierSchema).and(
    type('unknown').describe('The univeral resource indicator (URI) of the resource that failed.'),
  ),
  'Reason?': type(FailedItemReasonSchema).and(
    type('unknown').describe("The reason the resource's association could not be updated."),
  ),
}).describe(
  "Details of a resource that failed when trying to update it's association to a resource set.",
)

export type FailedItem = typeof FailedItemSchema.infer

export const FailedItemListSchema = type(FailedItemSchema).array()

export type FailedItemList = typeof FailedItemListSchema.infer

export const BatchAssociateResourceResponseSchema = type({
  ResourceSetIdentifier: type(IdentifierSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set, used in a request to refer to the resource set.',
    ),
  ),
  FailedItems: type(FailedItemListSchema).and(
    type('unknown').describe('The resources that failed to associate to the resource set.'),
  ),
})

export type BatchAssociateResourceResponse = typeof BatchAssociateResourceResponseSchema.infer

export const IdentifierListSchema = type(IdentifierSchema).array()

export type IdentifierList = typeof IdentifierListSchema.infer

export const BatchAssociateResourceRequestSchema = type({
  ResourceSetIdentifier: type(IdentifierSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set, used in a request to refer to the resource set.',
    ),
  ),
  Items: type(IdentifierListSchema).and(
    type('unknown').describe(
      'The uniform resource identifiers (URIs) of resources that should be associated to the resource set. The URIs must be Amazon Resource Names (ARNs).',
    ),
  ),
})

export type BatchAssociateResourceRequest = typeof BatchAssociateResourceRequestSchema.infer

export const BatchDisassociateResourceResponseSchema = type({
  ResourceSetIdentifier: type(IdentifierSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set, used in a request to refer to the resource set.',
    ),
  ),
  FailedItems: type(FailedItemListSchema).and(
    type('unknown').describe('The resources that failed to disassociate from the resource set.'),
  ),
})

export type BatchDisassociateResourceResponse = typeof BatchDisassociateResourceResponseSchema.infer

export const BatchDisassociateResourceRequestSchema = type({
  ResourceSetIdentifier: type(IdentifierSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set, used in a request to refer to the resource set.',
    ),
  ),
  Items: type(IdentifierListSchema).and(
    type('unknown').describe(
      'The uniform resource identifiers (URI) of resources that should be disassociated from the resource set. The URIs must be Amazon Resource Names (ARNs).',
    ),
  ),
})

export type BatchDisassociateResourceRequest = typeof BatchDisassociateResourceRequestSchema.infer

export const ListIdSchema = type('string')
  .and(/^[a-z0-9A-Z-]{36}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type ListId = typeof ListIdSchema.infer

export const DeleteAppsListRequestSchema = type({
  ListId: type(ListIdSchema).and(
    type('unknown').describe(
      'The ID of the applications list that you want to delete. You can retrieve this ID from <code>PutAppsList</code>, <code>ListAppsLists</code>, and <code>GetAppsList</code>.',
    ),
  ),
})

export type DeleteAppsListRequest = typeof DeleteAppsListRequestSchema.infer

export const DeleteNotificationChannelRequestSchema = type({})

export type DeleteNotificationChannelRequest = typeof DeleteNotificationChannelRequestSchema.infer

export const PolicyIdSchema = type('string')
  .and(/^[a-z0-9A-Z-]{36}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type PolicyId = typeof PolicyIdSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DeletePolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the policy that you want to delete. You can retrieve this ID from <code>PutPolicy</code> and <code>ListPolicies</code>.',
    ),
  ),
  'DeleteAllPolicyResources?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>If <code>True</code>, the request performs cleanup according to the policy type. </p> <p>For WAF and Shield Advanced policies, the cleanup does the following:</p> <ul> <li> <p>Deletes rule groups created by Firewall Manager</p> </li> <li> <p>Removes web ACLs from in-scope resources</p> </li> <li> <p>Deletes web ACLs that contain no rules or rule groups</p> </li> </ul> <p>For security group policies, the cleanup does the following for each security group in the policy:</p> <ul> <li> <p>Disassociates the security group from in-scope resources </p> </li> <li> <p>Deletes the security group if it was created through Firewall Manager and if it's no longer associated with any resources through another policy</p> </li> </ul> <p>After the cleanup, in-scope resources are no longer protected by web ACLs in this policy. Protection of out-of-scope resources remains unchanged. Scope is determined by tags that you create and accounts that you associate with the policy. When creating the policy, if you specify that only resources in specific accounts or with specific tags are in scope of the policy, those accounts and resources are handled by the policy. All others are out of scope. If you don't specify tags or accounts, all resources are in scope. </p>",
    ),
  ),
})

export type DeletePolicyRequest = typeof DeletePolicyRequestSchema.infer

export const DeleteProtocolsListRequestSchema = type({
  ListId: type(ListIdSchema).and(
    type('unknown').describe(
      'The ID of the protocols list that you want to delete. You can retrieve this ID from <code>PutProtocolsList</code>, <code>ListProtocolsLists</code>, and <code>GetProtocolsLost</code>.',
    ),
  ),
})

export type DeleteProtocolsListRequest = typeof DeleteProtocolsListRequestSchema.infer

export const Base62IdSchema = type('string')
  .and(/^[a-z0-9A-Z]{22}$/)
  .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))

export type Base62Id = typeof Base62IdSchema.infer

export const DeleteResourceSetRequestSchema = type({
  Identifier: type(Base62IdSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set, used in a request to refer to the resource set.',
    ),
  ),
})

export type DeleteResourceSetRequest = typeof DeleteResourceSetRequestSchema.infer

export const DisassociateAdminAccountRequestSchema = type({})

export type DisassociateAdminAccountRequest = typeof DisassociateAdminAccountRequestSchema.infer

export const DisassociateThirdPartyFirewallResponseSchema = type({
  'ThirdPartyFirewallStatus?': type(ThirdPartyFirewallAssociationStatusSchema).and(
    type('unknown').describe(
      'The current status for the disassociation of a Firewall Manager administrators account with a third-party firewall.',
    ),
  ),
})

export type DisassociateThirdPartyFirewallResponse =
  typeof DisassociateThirdPartyFirewallResponseSchema.infer

export const DisassociateThirdPartyFirewallRequestSchema = type({
  ThirdPartyFirewall: type(ThirdPartyFirewallSchema).and(
    type('unknown').describe('The name of the third-party firewall vendor.'),
  ),
})

export type DisassociateThirdPartyFirewallRequest =
  typeof DisassociateThirdPartyFirewallRequestSchema.infer

export const AccountRoleStatusSchema = type(
  "'READY' | 'CREATING' | 'PENDING_DELETION' | 'DELETING' | 'DELETED'",
)

export type AccountRoleStatus = typeof AccountRoleStatusSchema.infer

export const GetAdminAccountResponseSchema = type({
  'AdminAccount?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The account that is set as the Firewall Manager default administrator.',
    ),
  ),
  'RoleStatus?': type(AccountRoleStatusSchema).and(
    type('unknown').describe(
      'The status of the account that you set as the Firewall Manager default administrator.',
    ),
  ),
})

export type GetAdminAccountResponse = typeof GetAdminAccountResponseSchema.infer

export const GetAdminAccountRequestSchema = type({})

export type GetAdminAccountRequest = typeof GetAdminAccountRequestSchema.infer

export const AccountIdListSchema = type(AWSAccountIdSchema).array()

export type AccountIdList = typeof AccountIdListSchema.infer

export const AccountScopeSchema = type({
  'Accounts?': type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of accounts within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>ExcludeSpecifiedAccounts</code>. If <code>ExcludeSpecifiedAccounts</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all members of the organization except for the accounts in this list. If <code>ExcludeSpecifiedAccounts</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the accounts in this list.',
    ),
  ),
  'AllAccountsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that indicates if the administrator can apply policies to all accounts within an organization. If true, the administrator can apply policies to all accounts within the organization. You can either enable management of all accounts through this operation, or you can specify a list of accounts to manage in <code>AccountScope$Accounts</code>. You cannot specify both.',
    ),
  ),
  'ExcludeSpecifiedAccounts?': type(BooleanSchema).and(
    type('unknown').describe(
      "A boolean value that excludes the accounts in <code>AccountScope$Accounts</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all members of the organization except for the accounts listed in <code>AccountScope$Accounts</code>. You can either specify a list of accounts to exclude by <code>AccountScope$Accounts</code>, or you can enable management of all accounts by <code>AccountScope$AllAccountsEnabled</code>. You cannot specify both.",
    ),
  ),
}).describe(
  "Configures the accounts within the administrator's Organizations organization that the specified Firewall Manager administrator can apply policies to.",
)

export type AccountScope = typeof AccountScopeSchema.infer

export const OrganizationalUnitIdSchema = type('string')
  .and(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))

export type OrganizationalUnitId = typeof OrganizationalUnitIdSchema.infer

export const OrganizationalUnitIdListSchema = type(OrganizationalUnitIdSchema).array()

export type OrganizationalUnitIdList = typeof OrganizationalUnitIdListSchema.infer

export const OrganizationalUnitScopeSchema = type({
  'OrganizationalUnits?': type(OrganizationalUnitIdListSchema).and(
    type('unknown').describe(
      'The list of OUs within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code>. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs in this list. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the OUs in this list.',
    ),
  ),
  'AllOrganizationalUnitsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that indicates if the administrator can apply policies to all OUs within an organization. If true, the administrator can manage all OUs within the organization. You can either enable management of all OUs through this operation, or you can specify OUs to manage in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You cannot specify both.',
    ),
  ),
  'ExcludeSpecifiedOrganizationalUnits?': type(BooleanSchema).and(
    type('unknown').describe(
      "A boolean value that excludes the OUs in <code>OrganizationalUnitScope$OrganizationalUnits</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs listed in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You can either specify a list of OUs to exclude by <code>OrganizationalUnitScope$OrganizationalUnits</code>, or you can enable management of all OUs by <code>OrganizationalUnitScope$AllOrganizationalUnitsEnabled</code>. You cannot specify both.",
    ),
  ),
}).describe(
  'Defines the Organizations organizational units (OUs) that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
)

export type OrganizationalUnitScope = typeof OrganizationalUnitScopeSchema.infer

export const AWSRegionSchema = type('string')
  .and(/^(af|ap|ca|eu|il|me|mx|sa|us|cn|us-gov)-\w+-\d+$/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AWSRegion = typeof AWSRegionSchema.infer

export const AWSRegionListSchema = type(type(AWSRegionSchema).array()).and(
  type('0 <= unknown[] <= 64'),
)

export type AWSRegionList = typeof AWSRegionListSchema.infer

export const RegionScopeSchema = type({
  'Regions?': type(AWSRegionListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
    ),
  ),
  'AllRegionsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Allows the specified Firewall Manager administrator to manage all Amazon Web Services Regions.',
    ),
  ),
}).describe(
  'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can manage.',
)

export type RegionScope = typeof RegionScopeSchema.infer

export const SecurityServiceTypeSchema = type(
  "'WAF' | 'WAFV2' | 'SHIELD_ADVANCED' | 'SECURITY_GROUPS_COMMON' | 'SECURITY_GROUPS_CONTENT_AUDIT' | 'SECURITY_GROUPS_USAGE_AUDIT' | 'NETWORK_FIREWALL' | 'DNS_FIREWALL' | 'THIRD_PARTY_FIREWALL' | 'IMPORT_NETWORK_FIREWALL'",
)

export type SecurityServiceType = typeof SecurityServiceTypeSchema.infer

export const SecurityServiceTypeListSchema = type(type(SecurityServiceTypeSchema).array()).and(
  type('0 <= unknown[] <= 32'),
)

export type SecurityServiceTypeList = typeof SecurityServiceTypeListSchema.infer

export const PolicyTypeScopeSchema = type({
  'PolicyTypes?': type(SecurityServiceTypeListSchema).and(
    type('unknown').describe(
      'The list of policy types that the specified Firewall Manager administrator can manage.',
    ),
  ),
  'AllPolicyTypesEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Allows the specified Firewall Manager administrator to manage all Firewall Manager policy types, except for third-party policy types. Third-party policy types can only be managed by the Firewall Manager default administrator.',
    ),
  ),
}).describe(
  'Defines the policy types that the specified Firewall Manager administrator can manage.',
)

export type PolicyTypeScope = typeof PolicyTypeScopeSchema.infer

export const AdminScopeSchema = type({
  'AccountScope?': type(AccountScopeSchema).and(
    type('unknown').describe(
      'Defines the accounts that the specified Firewall Manager administrator can apply policies to.',
    ),
  ),
  'OrganizationalUnitScope?': type(OrganizationalUnitScopeSchema).and(
    type('unknown').describe(
      'Defines the Organizations organizational units that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
    ),
  ),
  'RegionScope?': type(RegionScopeSchema).and(
    type('unknown').describe(
      'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
    ),
  ),
  'PolicyTypeScope?': type(PolicyTypeScopeSchema).and(
    type('unknown').describe(
      'Defines the Firewall Manager policy types that the specified Firewall Manager administrator can create and manage.',
    ),
  ),
}).describe(
  'Defines the resources that the Firewall Manager administrator can manage. For more information about administrative scope, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
)

export type AdminScope = typeof AdminScopeSchema.infer

export const OrganizationStatusSchema = type(
  "'ONBOARDING' | 'ONBOARDING_COMPLETE' | 'OFFBOARDING' | 'OFFBOARDING_COMPLETE'",
)

export type OrganizationStatus = typeof OrganizationStatusSchema.infer

export const GetAdminScopeResponseSchema = type({
  'AdminScope?': type(AdminScopeSchema).and(
    type('unknown').describe(
      'Contains details about the administrative scope of the requested account.',
    ),
  ),
  'Status?': type(OrganizationStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
    ),
  ),
})

export type GetAdminScopeResponse = typeof GetAdminScopeResponseSchema.infer

export const GetAdminScopeRequestSchema = type({
  AdminAccount: type(AWSAccountIdSchema).and(
    type('unknown').describe('The administator account that you want to get the details for.'),
  ),
})

export type GetAdminScopeRequest = typeof GetAdminScopeRequestSchema.infer

export const ResourceNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const UpdateTokenSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type UpdateToken = typeof UpdateTokenSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeStamp = typeof TimeStampSchema.infer

export const ProtocolSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type Protocol = typeof ProtocolSchema.infer

export const IPPortNumberSchema = type('number.integer >= 0 & number.integer <= 65535')

export type IPPortNumber = typeof IPPortNumberSchema.infer

export const AppSchema = type({
  AppName: type(ResourceNameSchema).and(type('unknown').describe("The application's name.")),
  Protocol: type(ProtocolSchema).and(
    type('unknown').describe(
      'The IP protocol name or number. The name can be one of <code>tcp</code>, <code>udp</code>, or <code>icmp</code>. For information on possible numbers, see <a href="https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>.',
    ),
  ),
  Port: type(IPPortNumberSchema).and(
    type('unknown').describe("The application's port number, for example <code>80</code>."),
  ),
}).describe('An individual Firewall Manager application.')

export type App = typeof AppSchema.infer

export const AppsListSchema = type(AppSchema).array()

export type AppsList = typeof AppsListSchema.infer

export const PreviousAppsListSchema = type({ '[string]': AppsListSchema })

export type PreviousAppsList = typeof PreviousAppsListSchema.infer

export const AppsListDataSchema = type({
  'ListId?': type(ListIdSchema).and(
    type('unknown').describe('The ID of the Firewall Manager applications list.'),
  ),
  ListName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Firewall Manager applications list.'),
  ),
  'ListUpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
    ),
  ),
  'CreateTime?': type(TimeStampSchema).and(
    type('unknown').describe('The time that the Firewall Manager applications list was created.'),
  ),
  'LastUpdateTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time that the Firewall Manager applications list was last updated.',
    ),
  ),
  AppsList: type(AppsListSchema).and(
    type('unknown').describe('An array of applications in the Firewall Manager applications list.'),
  ),
  'PreviousAppsList?': type(PreviousAppsListSchema).and(
    type('unknown').describe(
      'A map of previous version numbers to their corresponding <code>App</code> object arrays.',
    ),
  ),
}).describe('An Firewall Manager applications list.')

export type AppsListData = typeof AppsListDataSchema.infer

export const ResourceArnSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const GetAppsListResponseSchema = type({
  'AppsList?': type(AppsListDataSchema).and(
    type('unknown').describe('Information about the specified Firewall Manager applications list.'),
  ),
  'AppsListArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the applications list.'),
  ),
})

export type GetAppsListResponse = typeof GetAppsListResponseSchema.infer

export const GetAppsListRequestSchema = type({
  ListId: type(ListIdSchema).and(
    type('unknown').describe(
      'The ID of the Firewall Manager applications list that you want the details for.',
    ),
  ),
  'DefaultList?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
    ),
  ),
})

export type GetAppsListRequest = typeof GetAppsListRequestSchema.infer

export const ResourceIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const ViolationReasonSchema = type.enumerated(
  'WEB_ACL_MISSING_RULE_GROUP',
  'RESOURCE_MISSING_WEB_ACL',
  'RESOURCE_INCORRECT_WEB_ACL',
  'RESOURCE_MISSING_SHIELD_PROTECTION',
  'RESOURCE_MISSING_WEB_ACL_OR_SHIELD_PROTECTION',
  'RESOURCE_MISSING_SECURITY_GROUP',
  'RESOURCE_VIOLATES_AUDIT_SECURITY_GROUP',
  'SECURITY_GROUP_UNUSED',
  'SECURITY_GROUP_REDUNDANT',
  'FMS_CREATED_SECURITY_GROUP_EDITED',
  'MISSING_FIREWALL',
  'MISSING_FIREWALL_SUBNET_IN_AZ',
  'MISSING_EXPECTED_ROUTE_TABLE',
  'NETWORK_FIREWALL_POLICY_MODIFIED',
  'FIREWALL_SUBNET_IS_OUT_OF_SCOPE',
  'INTERNET_GATEWAY_MISSING_EXPECTED_ROUTE',
  'FIREWALL_SUBNET_MISSING_EXPECTED_ROUTE',
  'UNEXPECTED_FIREWALL_ROUTES',
  'UNEXPECTED_TARGET_GATEWAY_ROUTES',
  'TRAFFIC_INSPECTION_CROSSES_AZ_BOUNDARY',
  'INVALID_ROUTE_CONFIGURATION',
  'MISSING_TARGET_GATEWAY',
  'INTERNET_TRAFFIC_NOT_INSPECTED',
  'BLACK_HOLE_ROUTE_DETECTED',
  'BLACK_HOLE_ROUTE_DETECTED_IN_FIREWALL_SUBNET',
  'RESOURCE_MISSING_DNS_FIREWALL',
  'ROUTE_HAS_OUT_OF_SCOPE_ENDPOINT',
  'FIREWALL_SUBNET_MISSING_VPCE_ENDPOINT',
)

export type ViolationReason = typeof ViolationReasonSchema.infer

export const ResourceTypeSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceType = typeof ResourceTypeSchema.infer

export const LengthBoundedStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type LengthBoundedString = typeof LengthBoundedStringSchema.infer

export const ComplianceViolatorMetadataSchema = type({ '[string]': LengthBoundedStringSchema })

export type ComplianceViolatorMetadata = typeof ComplianceViolatorMetadataSchema.infer

export const ComplianceViolatorSchema = type({
  'ResourceId?': type(ResourceIdSchema).and(type('unknown').describe('The resource ID.')),
  'ViolationReason?': type(ViolationReasonSchema).and(
    type('unknown').describe('The reason that the resource is not protected by the policy.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For example: <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::CloudFront::Distribution</code>, or <code>AWS::NetworkFirewall::FirewallPolicy</code>.',
    ),
  ),
  'Metadata?': type(ComplianceViolatorMetadataSchema).and(
    type('unknown').describe(
      "Metadata about the resource that doesn't comply with the policy scope.",
    ),
  ),
}).describe('Details of the resource that is not protected by the policy.')

export type ComplianceViolator = typeof ComplianceViolatorSchema.infer

export const ComplianceViolatorsSchema = type(ComplianceViolatorSchema).array()

export type ComplianceViolators = typeof ComplianceViolatorsSchema.infer

export const DetailedInfoSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=,+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type DetailedInfo = typeof DetailedInfoSchema.infer

export const IssueInfoMapSchema = type({ '[string]': DetailedInfoSchema })

export type IssueInfoMap = typeof IssueInfoMapSchema.infer

export const PolicyComplianceDetailSchema = type({
  'PolicyOwner?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account that created the Firewall Manager policy.',
    ),
  ),
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe('The ID of the Firewall Manager policy.'),
  ),
  'MemberAccount?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'Violators?': type(ComplianceViolatorsSchema).and(
    type('unknown').describe(
      "An array of resources that aren't protected by the WAF or Shield Advanced policy or that aren't in compliance with the security group policy.",
    ),
  ),
  'EvaluationLimitExceeded?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if over 100 resources are noncompliant with the Firewall Manager policy.',
    ),
  ),
  'ExpiredAt?': type(TimeStampSchema).and(
    type('unknown').describe(
      'A timestamp that indicates when the returned information should be considered out of date.',
    ),
  ),
  'IssueInfoMap?': type(IssueInfoMapSchema).and(
    type('unknown').describe(
      'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
    ),
  ),
}).describe(
  'Describes the noncompliant resources in a member account for a specific Firewall Manager policy. A maximum of 100 entries are displayed. If more than 100 resources are noncompliant, <code>EvaluationLimitExceeded</code> is set to <code>True</code>.',
)

export type PolicyComplianceDetail = typeof PolicyComplianceDetailSchema.infer

export const GetComplianceDetailResponseSchema = type({
  'PolicyComplianceDetail?': type(PolicyComplianceDetailSchema).and(
    type('unknown').describe(
      'Information about the resources and the policy that you specified in the <code>GetComplianceDetail</code> request.',
    ),
  ),
})

export type GetComplianceDetailResponse = typeof GetComplianceDetailResponseSchema.infer

export const GetComplianceDetailRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the policy that you want to get the details for. <code>PolicyId</code> is returned by <code>PutPolicy</code> and by <code>ListPolicies</code>.',
    ),
  ),
  MemberAccount: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account that owns the resources that you want to get the details for.',
    ),
  ),
})

export type GetComplianceDetailRequest = typeof GetComplianceDetailRequestSchema.infer

export const GetNotificationChannelResponseSchema = type({
  'SnsTopicArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The SNS topic that records Firewall Manager activity. '),
  ),
  'SnsRoleName?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The IAM role that is used by Firewall Manager to record activity to SNS.',
    ),
  ),
})

export type GetNotificationChannelResponse = typeof GetNotificationChannelResponseSchema.infer

export const GetNotificationChannelRequestSchema = type({})

export type GetNotificationChannelRequest = typeof GetNotificationChannelRequestSchema.infer

export const PolicyUpdateTokenSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PolicyUpdateToken = typeof PolicyUpdateTokenSchema.infer

export const ManagedServiceDataSchema = type('string')
  .and(/^((?!\\[nr]).)+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type ManagedServiceData = typeof ManagedServiceDataSchema.infer

export const FirewallDeploymentModelSchema = type("'CENTRALIZED' | 'DISTRIBUTED'")

export type FirewallDeploymentModel = typeof FirewallDeploymentModelSchema.infer

export const NetworkFirewallPolicySchema = type({
  'FirewallDeploymentModel?': type(FirewallDeploymentModelSchema).and(
    type('unknown').describe(
      'Defines the deployment model to use for the firewall policy. To use a distributed model, set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>.',
    ),
  ),
}).describe(
  'Configures the firewall policy deployment model of Network Firewall. For information about Network Firewall deployment models, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/architectures.html">Network Firewall example architectures with routing</a> in the <i>Network Firewall Developer Guide</i>.',
)

export type NetworkFirewallPolicy = typeof NetworkFirewallPolicySchema.infer

export const ThirdPartyFirewallPolicySchema = type({
  'FirewallDeploymentModel?': type(FirewallDeploymentModelSchema).and(
    type('unknown').describe(
      'Defines the deployment model to use for the third-party firewall policy.',
    ),
  ),
}).describe('Configures the deployment model for the third-party firewall.')

export type ThirdPartyFirewallPolicy = typeof ThirdPartyFirewallPolicySchema.infer

export const PolicyOptionSchema = type({
  'NetworkFirewallPolicy?': type(NetworkFirewallPolicySchema).and(
    type('unknown').describe('Defines the deployment model to use for the firewall policy.'),
  ),
  'ThirdPartyFirewallPolicy?': type(ThirdPartyFirewallPolicySchema).and(
    type('unknown').describe('Defines the policy options for a third-party firewall policy.'),
  ),
}).describe(
  "Contains the Network Firewall firewall policy options to configure the policy's deployment model and third-party firewall policy settings.",
)

export type PolicyOption = typeof PolicyOptionSchema.infer

export const SecurityServicePolicyDataSchema = type({
  Type: type(SecurityServiceTypeSchema).and(
    type('unknown').describe(
      'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy. For security group policies, Firewall Manager supports one security group for each common policy and for each content audit policy. This is an adjustable limit that you can increase by contacting Amazon Web Services Support.',
    ),
  ),
  'ManagedServiceData?': type(ManagedServiceDataSchema).and(
    type('unknown').describe(
      '<p>Details about the service that are specific to the service type, in JSON format. </p> <ul> <li> <p>Example: <code>DNS_FIREWALL</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>IMPORT_NETWORK_FIREWALL</code> <code>"{\\"type\\":\\"IMPORT_NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:000000000000:stateless-rulegroup\\/rg1\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:drop\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:pass\\"],\\"networkFirewallStatelessCustomActions\\":[],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:aws-managed:stateful-rulegroup\\/ThreatSignaturesEmergingEventsStrictOrder\\",\\"priority\\":8}],\\"networkFirewallStatefulEngineOptions\\":{\\"ruleOrder\\":\\"STRICT_ORDER\\"},\\"networkFirewallStatefulDefaultActions\\":[\\"aws:drop_strict\\"]}}"</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Centralized deployment model</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}},\\"firewallDeploymentModel\\":{\\"centralizedFirewallDeploymentModel\\":{\\"centralizedFirewallOrchestrationConfig\\":{\\"inspectionVpcIds\\":[{\\"resourceId\\":\\"vpc-1234\\",\\"accountId\\":\\"123456789011\\"}],\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneId\\":null,\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"allowedIPV4CidrList\\":[]}}}}"</code> </p> <p> To use the centralized deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>CENTRALIZED</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"OFF\\"},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p> With automatic Availbility Zone configuration, Firewall Manager chooses which Availability Zones to create the endpoints in. To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration and route management</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"]},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\": \\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\", \\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{ \\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[ \\"10.0.0.0/28\\"]}]} },\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"OFF\\",\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p> With custom Availability Zone configuration, you define which specific Availability Zones to create endpoints in by configuring <code>firewallCreationConfig</code>. To configure the Availability Zones in <code>firewallCreationConfig</code>, specify either the <code>availabilityZoneName</code> or <code>availabilityZoneId</code> parameter, not both parameters. </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration and route management</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"],\\"routeManagementConfig\\":{\\"allowCrossAZTrafficIfNoEndpoint\\":true}},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>THIRD_PARTY_FIREWALL</code> </p> <p> <code>"{ "type":"THIRD_PARTY_FIREWALL", "thirdPartyFirewall":"PALO_ALTO_NETWORKS_CLOUD_NGFW", "thirdPartyFirewallConfig":{ "thirdPartyFirewallPolicyList":["global-1"] }, "firewallDeploymentModel":{ "distributedFirewallDeploymentModel":{ "distributedFirewallOrchestrationConfig":{ "firewallCreationConfig":{ "endpointLocation":{ "availabilityZoneConfigList":[ { "availabilityZoneName":"${AvailabilityZone}" } ] } }, "allowedIPV4CidrList":[ ] } } } }"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> - Security group tag distribution </p> <p> <code>""{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"revertManualSecurityGroupChanges\\":true,\\"exclusiveResourceSecurityGroupManagement\\":false,\\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":false,\\"enableTagDistribution\\":true}""</code> </p> <p> Firewall Manager automatically distributes tags from the primary group to the security groups created by this policy. To use security group tag distribution, you must also set <code>revertManualSecurityGroupChanges</code> to <code>true</code>, otherwise Firewall Manager won\'t be able to create the policy. When you enable <code>revertManualSecurityGroupChanges</code>, Firewall Manager identifies and reports when the security groups created by this policy become non-compliant. </p> <p> Firewall Manager won\'t distrubute system tags added by Amazon Web Services services into the replica security groups. System tags begin with the <code>aws:</code> prefix. </p> </li> <li> <p>Example: Shared VPCs. Apply the preceding policy to resources in shared VPCs as well as to those in VPCs that the account owns </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":true,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_CONTENT_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_CONTENT_AUDIT\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"securityGroupAction\\":{\\"type\\":\\"ALLOW\\"}}"</code> </p> <p>The security group action for content audit can be <code>ALLOW</code> or <code>DENY</code>. For <code>ALLOW</code>, all in-scope security group rules must be within the allowed range of the policy\'s security group rules. For <code>DENY</code>, all in-scope security group rules must not contain a value or a range that matches a rule value or range in the policy security group.</p> </li> <li> <p>Example: <code>SECURITY_GROUPS_USAGE_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_USAGE_AUDIT\\",\\"deleteUnusedSecurityGroups\\":true,\\"coalesceRedundantSecurityGroups\\":true}"</code> </p> </li> <li> <p>Specification for <code>SHIELD_ADVANCED</code> for Amazon CloudFront distributions </p> <p> <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED|IGNORED|DISABLED\\", \\"automaticResponseAction\\":\\"BLOCK|COUNT\\"}, \\"overrideCustomerWebaclClassic\\":true|false}"</code> </p> <p>For example: <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED\\", \\"automaticResponseAction\\":\\"COUNT\\"}}"</code> </p> <p>The default value for <code>automaticResponseStatus</code> is <code>IGNORED</code>. The value for <code>automaticResponseAction</code> is only required when <code>automaticResponseStatus</code> is set to <code>ENABLED</code>. The default value for <code>overrideCustomerWebaclClassic</code> is <code>false</code>.</p> <p>For other resource types that you can protect with a Shield Advanced policy, this <code>ManagedServiceData</code> configuration is an empty string.</p> </li> <li> <p>Example: <code>WAFV2</code> - Account takeover prevention and Bot Control managed rule groups, and rule action override </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesATPRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesATPRuleSet\\":{\\"loginPath\\":\\"/loginpath\\",\\"requestInspection\\":{\\"payloadType\\":\\"FORM_ENCODED|JSON\\",\\"usernameField\\":{\\"identifier\\":\\"/form/username\\"},\\"passwordField\\":{\\"identifier\\":\\"/form/password\\"}}}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true},{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesBotControlRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesBotControlRuleSet\\":{\\"inspectionLevel\\":\\"TARGETED|COMMON\\"}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true,\\"ruleActionOverrides\\":[{\\"name\\":\\"Rule1\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}},{\\"name\\":\\"Rule2\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <ul> <li> <p>Fraud Control account takeover prevention (ATP) - For information about the properties available for <code>AWSManagedRulesATPRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesATPRuleSet.html">AWSManagedRulesATPRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Bot Control - For information about <code>AWSManagedRulesBotControlRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesBotControlRuleSet.html">AWSManagedRulesBotControlRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Rule action overrides - Firewall Manager supports rule action overrides only for managed rule groups. To configure a <code>RuleActionOverrides</code> add the <code>Name</code> of the rule to override, and <code>ActionToUse</code>, which is the new action to use for the rule. For information about using rule action override, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_RuleActionOverride.html">RuleActionOverride</a> in the <i>WAF API Reference</i>.</p> </li> </ul> </li> <li> <p>Example: <code>WAFV2</code> - <code>CAPTCHA</code> and <code>Challenge</code> configs </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true,\\"captchaConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":500}},\\"challengeConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":800}},\\"tokenDomains\\":[\\"google.com\\",\\"amazon.com\\"]}"</code> </p> <p>If you update the policy\'s values for <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code>, Firewall Manager will overwrite your local web ACLs to contain the new value(s). However, if you don\'t update the policy\'s <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code> values, the values in your local web ACLs will remain unchanged. For information about CAPTCHA and Challenge configs, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_CaptchaConfig.html">CaptchaConfig</a> and <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_ChallengeConfig.html">ChallengeConfig</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Example: <code>WAFV2</code> - Firewall Manager support for WAF managed rule group versioning </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":true,\\"version\\":\\"Version_2.0\\",\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesCommonRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[{\\"name\\":\\"NoUserAgent_HEADER\\"}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\":[\\"arn:aws:firehose:us-west-2:12345678912:deliverystream/aws-waf-logs-fms-admin-destination\\"],\\"redactedFields\\":[{\\"redactedFieldType\\":\\"SingleHeader\\",\\"redactedFieldValue\\":\\"Cookies\\"},{\\"redactedFieldType\\":\\"Method\\"}]}}"</code> </p> <p> To use a specific version of a WAF managed rule group in your Firewall Manager policy, you must set <code>versionEnabled</code> to <code>true</code>, and set <code>version</code> to the version you\'d like to use. If you don\'t set <code>versionEnabled</code> to <code>true</code>, or if you omit <code>versionEnabled</code>, then Firewall Manager uses the default version of the WAF managed rule group. </p> </li> <li> <p>Example: <code>WAFV2</code> - Logging configurations </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null, \\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\": {\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\", \\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"} ,\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[], \\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[], \\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\" :null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\" :false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\": [\\"arn:aws:s3:::aws-waf-logs-example-bucket\\"] ,\\"redactedFields\\":[],\\"loggingFilterConfigs\\":{\\"defaultBehavior\\":\\"KEEP\\", \\"filters\\":[{\\"behavior\\":\\"KEEP\\",\\"requirement\\":\\"MEETS_ALL\\", \\"conditions\\":[{\\"actionCondition\\":\\"CAPTCHA\\"},{\\"actionCondition\\": \\"CHALLENGE\\"}, {\\"actionCondition\\":\\"EXCLUDED_AS_COUNT\\"}]}]}},\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <p>Firewall Manager supports Amazon Kinesis Data Firehose and Amazon S3 as the <code>logDestinationConfigs</code> in your <code>loggingConfiguration</code>. For information about WAF logging configurations, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_LoggingConfiguration.html">LoggingConfiguration</a> in the <i>WAF API Reference</i> </p> <p>In the <code>loggingConfiguration</code>, you can specify one <code>logDestinationConfigs</code>. Optionally provide as many as 20 <code>redactedFields</code>. The <code>RedactedFieldType</code> must be one of <code>URI</code>, <code>QUERY_STRING</code>, <code>HEADER</code>, or <code>METHOD</code>.</p> </li> <li> <p>Example: <code>WAF Classic</code> </p> <p> <code>"{\\"type\\": \\"WAF\\", \\"ruleGroups\\": [{\\"id\\":\\"12345678-1bcd-9012-efga-0987654321ab\\", \\"overrideAction\\" : {\\"type\\": \\"COUNT\\"}}], \\"defaultAction\\": {\\"type\\": \\"BLOCK\\"}}"</code> </p> </li> </ul>',
    ),
  ),
  'PolicyOption?': type(PolicyOptionSchema).and(
    type('unknown').describe(
      'Contains the Network Firewall firewall policy options to configure a centralized deployment model.',
    ),
  ),
}).describe('Details about the security service that is being used to protect the resources.')

export type SecurityServicePolicyData = typeof SecurityServicePolicyDataSchema.infer

export const ResourceTypeListSchema = type(ResourceTypeSchema).array()

export type ResourceTypeList = typeof ResourceTypeListSchema.infer

export const ResourceTagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceTagKey = typeof ResourceTagKeySchema.infer

export const ResourceTagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceTagValue = typeof ResourceTagValueSchema.infer

export const ResourceTagSchema = type({
  Key: type(ResourceTagKeySchema).and(type('unknown').describe('The resource tag key.')),
  'Value?': type(ResourceTagValueSchema).and(type('unknown').describe('The resource tag value.')),
}).describe(
  'The resource tags that Firewall Manager uses to determine if a particular resource should be included or excluded from the Firewall Manager policy. Tags enable you to categorize your Amazon Web Services resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value. Firewall Manager combines the tags with "AND" so that, if you add more than one tag to a policy scope, a resource must have all the specified tags to be included or excluded. For more information, see <a href="https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/tag-editor.html">Working with Tag Editor</a>.',
)

export type ResourceTag = typeof ResourceTagSchema.infer

export const ResourceTagsSchema = type(type(ResourceTagSchema).array()).and(
  type('0 <= unknown[] <= 8'),
)

export type ResourceTags = typeof ResourceTagsSchema.infer

export const CustomerPolicyScopeIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type CustomerPolicyScopeId = typeof CustomerPolicyScopeIdSchema.infer

export const CustomerPolicyScopeIdListSchema = type(CustomerPolicyScopeIdSchema).array()

export type CustomerPolicyScopeIdList = typeof CustomerPolicyScopeIdListSchema.infer

export const CustomerPolicyScopeMapSchema = type({ '[string]': CustomerPolicyScopeIdListSchema })

export type CustomerPolicyScopeMap = typeof CustomerPolicyScopeMapSchema.infer

export const ResourceSetIdsSchema = type(Base62IdSchema).array()

export type ResourceSetIds = typeof ResourceSetIdsSchema.infer

export const ResourceDescriptionSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceDescription = typeof ResourceDescriptionSchema.infer

export const CustomerPolicyStatusSchema = type("'ACTIVE' | 'OUT_OF_ADMIN_SCOPE'")

export type CustomerPolicyStatus = typeof CustomerPolicyStatusSchema.infer

export const PolicySchema = type({
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe('The ID of the Firewall Manager policy.'),
  ),
  PolicyName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Firewall Manager policy.'),
  ),
  'PolicyUpdateToken?': type(PolicyUpdateTokenSchema).and(
    type('unknown').describe(
      'A unique identifier for each update to the policy. When issuing a <code>PutPolicy</code> request, the <code>PolicyUpdateToken</code> in the request must match the <code>PolicyUpdateToken</code> of the current policy version. To get the <code>PolicyUpdateToken</code> of the current policy version, use a <code>GetPolicy</code> request.',
    ),
  ),
  SecurityServicePolicyData: type(SecurityServicePolicyDataSchema).and(
    type('unknown').describe(
      'Details about the security service that is being used to protect the resources.',
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. To apply this policy to multiple resource types, specify a resource type of <code>ResourceTypeList</code> and then specify the resource types in a <code>ResourceTypeList</code>.</p> <p>For WAF and Shield Advanced, resource types include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::ElasticLoadBalancing::LoadBalancer</code>, <code>AWS::EC2::EIP</code>, and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.</p>',
    ),
  ),
  'ResourceTypeList?': type(ResourceTypeListSchema).and(
    type('unknown').describe(
      'An array of <code>ResourceType</code> objects. Use this only to specify multiple resource types. To specify a single resource type, use <code>ResourceType</code>.',
    ),
  ),
  'ResourceTags?': type(ResourceTagsSchema).and(
    type('unknown').describe('An array of <code>ResourceTag</code> objects.'),
  ),
  ExcludeResourceTags: type(BooleanSchema).and(
    type('unknown').describe(
      'If set to <code>True</code>, resources with the tags that are specified in the <code>ResourceTag</code> array are not in scope of the policy. If set to <code>False</code>, and the <code>ResourceTag</code> array is not null, only resources with the specified tags are in scope of the policy.',
    ),
  ),
  RemediationEnabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if the policy should be automatically applied to new resources.',
    ),
  ),
  'DeleteUnusedFMManagedResources?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
    ),
  ),
  'IncludeMap?': type(CustomerPolicyScopeMapSchema).and(
    type('unknown').describe(
      '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to include in the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
    ),
  ),
  'ExcludeMap?': type(CustomerPolicyScopeMapSchema).and(
    type('unknown').describe(
      '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to exclude from the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
    ),
  ),
  'ResourceSetIds?': type(ResourceSetIdsSchema).and(
    type('unknown').describe('The unique identifiers of the resource sets used by the policy.'),
  ),
  'PolicyDescription?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('The definition of the Network Firewall firewall policy.'),
  ),
  'PolicyStatus?': type(CustomerPolicyStatusSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
    ),
  ),
}).describe('An Firewall Manager policy.')

export type Policy = typeof PolicySchema.infer

export const GetPolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('Information about the specified Firewall Manager policy.'),
  ),
  'PolicyArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified policy.'),
  ),
})

export type GetPolicyResponse = typeof GetPolicyResponseSchema.infer

export const GetPolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the Firewall Manager policy that you want the details for.',
    ),
  ),
})

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const InvalidTypeExceptionSchema = type('unknown')

export type InvalidTypeException = typeof InvalidTypeExceptionSchema.infer

export const ProtectionDataSchema = type('string')

export type ProtectionData = typeof ProtectionDataSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const GetProtectionStatusResponseSchema = type({
  'AdminAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Firewall Manager administrator account for this policy.',
    ),
  ),
  'ServiceType?': type(SecurityServiceTypeSchema).and(
    type('unknown').describe(
      'The service type that is protected by the policy. Currently, this is always <code>SHIELD_ADVANCED</code>.',
    ),
  ),
  'Data?': type(ProtectionDataSchema).and(
    type('unknown').describe(
      '<p>Details about the attack, including the following:</p> <ul> <li> <p>Attack type</p> </li> <li> <p>Account ID</p> </li> <li> <p>ARN of the resource attacked</p> </li> <li> <p>Start time of the attack</p> </li> <li> <p>End time of the attack (ongoing attacks will not have an end time)</p> </li> </ul> <p>The details are in JSON format. </p>',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p>If you have more objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more objects, submit another <code>GetProtectionStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.</p> <p>Amazon Web Services SDKs provide auto-pagination that identify <code>NextToken</code> in a response and make subsequent request calls automatically on your behalf. However, this feature is not supported by <code>GetProtectionStatus</code>. You must submit subsequent requests with <code>NextToken</code> using your own processes. </p>',
    ),
  ),
})

export type GetProtectionStatusResponse = typeof GetProtectionStatusResponseSchema.infer

export const PaginationMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type PaginationMaxResults = typeof PaginationMaxResultsSchema.infer

export const GetProtectionStatusRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the policy for which you want to get the attack information.',
    ),
  ),
  'MemberAccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account that is in scope of the policy that you want to get the details for.',
    ),
  ),
  'StartTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The start of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
    ),
  ),
  'EndTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The end of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> and you have more objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response, which you can use to retrieve another group of objects. For the second and subsequent <code>GetProtectionStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of objects.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of objects that you want Firewall Manager to return for this request. If you have more objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of objects.',
    ),
  ),
})

export type GetProtectionStatusRequest = typeof GetProtectionStatusRequestSchema.infer

export const ProtocolsListSchema = type(ProtocolSchema).array()

export type ProtocolsList = typeof ProtocolsListSchema.infer

export const PreviousProtocolsListSchema = type({ '[string]': ProtocolsListSchema })

export type PreviousProtocolsList = typeof PreviousProtocolsListSchema.infer

export const ProtocolsListDataSchema = type({
  'ListId?': type(ListIdSchema).and(
    type('unknown').describe('The ID of the Firewall Manager protocols list.'),
  ),
  ListName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Firewall Manager protocols list.'),
  ),
  'ListUpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
    ),
  ),
  'CreateTime?': type(TimeStampSchema).and(
    type('unknown').describe('The time that the Firewall Manager protocols list was created.'),
  ),
  'LastUpdateTime?': type(TimeStampSchema).and(
    type('unknown').describe('The time that the Firewall Manager protocols list was last updated.'),
  ),
  ProtocolsList: type(ProtocolsListSchema).and(
    type('unknown').describe('An array of protocols in the Firewall Manager protocols list.'),
  ),
  'PreviousProtocolsList?': type(PreviousProtocolsListSchema).and(
    type('unknown').describe(
      'A map of previous version numbers to their corresponding protocol arrays.',
    ),
  ),
}).describe('An Firewall Manager protocols list.')

export type ProtocolsListData = typeof ProtocolsListDataSchema.infer

export const GetProtocolsListResponseSchema = type({
  'ProtocolsList?': type(ProtocolsListDataSchema).and(
    type('unknown').describe('Information about the specified Firewall Manager protocols list.'),
  ),
  'ProtocolsListArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified protocols list.'),
  ),
})

export type GetProtocolsListResponse = typeof GetProtocolsListResponseSchema.infer

export const GetProtocolsListRequestSchema = type({
  ListId: type(ListIdSchema).and(
    type('unknown').describe(
      'The ID of the Firewall Manager protocols list that you want the details for.',
    ),
  ),
  'DefaultList?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
    ),
  ),
})

export type GetProtocolsListRequest = typeof GetProtocolsListRequestSchema.infer

export const NameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Description = typeof DescriptionSchema.infer

export const ResourceSetStatusSchema = type("'ACTIVE' | 'OUT_OF_ADMIN_SCOPE'")

export type ResourceSetStatus = typeof ResourceSetStatusSchema.infer

export const ResourceSetSchema = type({
  'Id?': type(Base62IdSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  Name: type(NameSchema).and(
    type('unknown').describe(
      "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the resource set.'),
  ),
  'UpdateToken?': type(UpdateTokenSchema).and(
    type('unknown').describe(
      "<p>An optional token that you can use for optimistic locking. Firewall Manager returns a token to your requests that access the resource set. The token marks the state of the resource set resource at the time of the request. Update tokens are not allowed when creating a resource set. After creation, each subsequent update call to the resource set requires the update token. </p> <p>To make an unconditional change to the resource set, omit the token in your update request. Without the token, Firewall Manager performs your updates regardless of whether the resource set has changed since you last retrieved it.</p> <p>To make a conditional change to the resource set, provide the token in your update request. Firewall Manager uses the token to ensure that the resource set hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the resource set again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
    ),
  ),
  ResourceTypeList: type(ResourceTypeListSchema).and(
    type('unknown').describe(
      'Determines the resources that can be associated to the resource set. Depending on your setting for max results and the number of resource sets, a single call might not return the full list.',
    ),
  ),
  'LastUpdateTime?': type(TimeStampSchema).and(
    type('unknown').describe('The last time that the resource set was changed.'),
  ),
  'ResourceSetStatus?': type(ResourceSetStatusSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
    ),
  ),
}).describe('A set of resources to include in a policy.')

export type ResourceSet = typeof ResourceSetSchema.infer

export const GetResourceSetResponseSchema = type({
  ResourceSet: type(ResourceSetSchema).and(
    type('unknown').describe('Information about the specified resource set.'),
  ),
  ResourceSetArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource set.'),
  ),
})

export type GetResourceSetResponse = typeof GetResourceSetResponseSchema.infer

export const GetResourceSetRequestSchema = type({
  Identifier: type(Base62IdSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set, used in a request to refer to the resource set.',
    ),
  ),
})

export type GetResourceSetRequest = typeof GetResourceSetRequestSchema.infer

export const MarketplaceSubscriptionOnboardingStatusSchema = type(
  "'NO_SUBSCRIPTION' | 'NOT_COMPLETE' | 'COMPLETE'",
)

export type MarketplaceSubscriptionOnboardingStatus =
  typeof MarketplaceSubscriptionOnboardingStatusSchema.infer

export const GetThirdPartyFirewallAssociationStatusResponseSchema = type({
  'ThirdPartyFirewallStatus?': type(ThirdPartyFirewallAssociationStatusSchema).and(
    type('unknown').describe(
      "<p>The current status for setting a Firewall Manager policy administrators account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
    ),
  ),
  'MarketplaceOnboardingStatus?': type(MarketplaceSubscriptionOnboardingStatusSchema).and(
    type('unknown').describe(
      "<p>The status for subscribing to the third-party firewall vendor in the Amazon Web Services Marketplace.</p> <ul> <li> <p> <code>NO_SUBSCRIPTION</code> - The Firewall Manager policy administrator isn't subscribed to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The Firewall Manager policy administrator is in the process of subscribing to the third-party firewall service in the Amazon Web Services Marketplace, but doesn't yet have an active subscription.</p> </li> <li> <p> <code>COMPLETE</code> - The Firewall Manager policy administrator has an active subscription to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> </ul>",
    ),
  ),
})

export type GetThirdPartyFirewallAssociationStatusResponse =
  typeof GetThirdPartyFirewallAssociationStatusResponseSchema.infer

export const GetThirdPartyFirewallAssociationStatusRequestSchema = type({
  ThirdPartyFirewall: type(ThirdPartyFirewallSchema).and(
    type('unknown').describe('The name of the third-party firewall vendor.'),
  ),
})

export type GetThirdPartyFirewallAssociationStatusRequest =
  typeof GetThirdPartyFirewallAssociationStatusRequestSchema.infer

export const ViolationTargetSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ViolationTarget = typeof ViolationTargetSchema.infer

export const ReferenceRuleSchema = type('string')

export type ReferenceRule = typeof ReferenceRuleSchema.infer

export const TargetViolationReasonSchema = type('string')
  .and(/\w+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TargetViolationReason = typeof TargetViolationReasonSchema.infer

export const TargetViolationReasonsSchema = type(TargetViolationReasonSchema).array()

export type TargetViolationReasons = typeof TargetViolationReasonsSchema.infer

export const PartialMatchSchema = type({
  'Reference?': type(ReferenceRuleSchema).and(
    type('unknown').describe(
      'The reference rule from the primary security group of the Firewall Manager policy.',
    ),
  ),
  'TargetViolationReasons?': type(TargetViolationReasonsSchema).and(
    type('unknown').describe('The violation reason.'),
  ),
}).describe(
  'The reference rule that partially matches the <code>ViolationTarget</code> rule and violation reason.',
)

export type PartialMatch = typeof PartialMatchSchema.infer

export const PartialMatchesSchema = type(PartialMatchSchema).array()

export type PartialMatches = typeof PartialMatchesSchema.infer

export const RemediationActionTypeSchema = type("'REMOVE' | 'MODIFY'")

export type RemediationActionType = typeof RemediationActionTypeSchema.infer

export const RemediationActionDescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RemediationActionDescription = typeof RemediationActionDescriptionSchema.infer

export const CIDRSchema = type('string')
  .and(/[a-f0-9:.\/]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CIDR = typeof CIDRSchema.infer

export const SecurityGroupRuleDescriptionSchema = type({
  'IPV4Range?': type(CIDRSchema).and(
    type('unknown').describe('The IPv4 ranges for the security group rule.'),
  ),
  'IPV6Range?': type(CIDRSchema).and(
    type('unknown').describe('The IPv6 ranges for the security group rule.'),
  ),
  'PrefixListId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the prefix list for the security group rule.'),
  ),
  'Protocol?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number.',
    ),
  ),
  'FromPort?': type(IPPortNumberSchema).and(
    type('unknown').describe(
      'The start of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number. A value of <code>-1</code> indicates all ICMP/ICMPv6 types.',
    ),
  ),
  'ToPort?': type(IPPortNumberSchema).and(
    type('unknown').describe(
      'The end of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code. A value of <code>-1</code> indicates all ICMP/ICMPv6 codes.',
    ),
  ),
}).describe('Describes a set of permissions for a security group rule.')

export type SecurityGroupRuleDescription = typeof SecurityGroupRuleDescriptionSchema.infer

export const SecurityGroupRemediationActionSchema = type({
  'RemediationActionType?': type(RemediationActionTypeSchema).and(
    type('unknown').describe('The remediation action that will be performed.'),
  ),
  'Description?': type(RemediationActionDescriptionSchema).and(
    type('unknown').describe('Brief description of the action that will be performed.'),
  ),
  'RemediationResult?': type(SecurityGroupRuleDescriptionSchema).and(
    type('unknown').describe(
      'The final state of the rule specified in the <code>ViolationTarget</code> after it is remediated.',
    ),
  ),
  'IsDefaultAction?': type(BooleanSchema).and(
    type('unknown').describe('Indicates if the current action is the default action.'),
  ),
}).describe('Remediation option for the rule specified in the <code>ViolationTarget</code>.')

export type SecurityGroupRemediationAction = typeof SecurityGroupRemediationActionSchema.infer

export const SecurityGroupRemediationActionsSchema = type(
  SecurityGroupRemediationActionSchema,
).array()

export type SecurityGroupRemediationActions = typeof SecurityGroupRemediationActionsSchema.infer

export const AwsVPCSecurityGroupViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('The security group rule that is being evaluated.'),
  ),
  'ViolationTargetDescription?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of the security group that violates the policy.'),
  ),
  'PartialMatches?': type(PartialMatchesSchema).and(
    type('unknown').describe(
      'List of rules specified in the security group of the Firewall Manager policy that partially match the <code>ViolationTarget</code> rule.',
    ),
  ),
  'PossibleSecurityGroupRemediationActions?': type(SecurityGroupRemediationActionsSchema).and(
    type('unknown').describe(
      'Remediation options for the rule specified in the <code>ViolationTarget</code>.',
    ),
  ),
}).describe(
  'Violation detail for the rule violation in a security group when compared to the primary security group of the Firewall Manager policy.',
)

export type AwsVPCSecurityGroupViolation = typeof AwsVPCSecurityGroupViolationSchema.infer

export const ResourceIdListSchema = type(ResourceIdSchema).array()

export type ResourceIdList = typeof ResourceIdListSchema.infer

export const AwsEc2NetworkInterfaceViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('The resource ID of the network interface.'),
  ),
  'ViolatingSecurityGroups?': type(ResourceIdListSchema).and(
    type('unknown').describe(
      'List of security groups that violate the rules specified in the primary security group of the Firewall Manager policy.',
    ),
  ),
}).describe('Violation detail for network interfaces associated with an EC2 instance.')

export type AwsEc2NetworkInterfaceViolation = typeof AwsEc2NetworkInterfaceViolationSchema.infer

export const AwsEc2NetworkInterfaceViolationsSchema = type(
  AwsEc2NetworkInterfaceViolationSchema,
).array()

export type AwsEc2NetworkInterfaceViolations = typeof AwsEc2NetworkInterfaceViolationsSchema.infer

export const AwsEc2InstanceViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('The resource ID of the EC2 instance.'),
  ),
  'AwsEc2NetworkInterfaceViolations?': type(AwsEc2NetworkInterfaceViolationsSchema).and(
    type('unknown').describe(
      'Violation detail for network interfaces associated with the EC2 instance.',
    ),
  ),
}).describe('Violation detail for an EC2 instance resource.')

export type AwsEc2InstanceViolation = typeof AwsEc2InstanceViolationSchema.infer

export const NetworkFirewallMissingFirewallViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe("The ID of the Network Firewall or VPC resource that's in violation."),
  ),
  'VPC?': type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID of the VPC associated with a violating subnet.'),
  ),
  'AvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('The Availability Zone of a violating subnet. '),
  ),
  'TargetViolationReason?': type(TargetViolationReasonSchema).and(
    type('unknown').describe('The reason the resource has this violation, if one is available. '),
  ),
}).describe(
  "Violation detail for Network Firewall for a subnet that doesn't have a Firewall Manager managed firewall in its VPC. ",
)

export type NetworkFirewallMissingFirewallViolation =
  typeof NetworkFirewallMissingFirewallViolationSchema.infer

export const NetworkFirewallMissingSubnetViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe("The ID of the Network Firewall or VPC resource that's in violation."),
  ),
  'VPC?': type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID of the VPC associated with a violating subnet.'),
  ),
  'AvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('The Availability Zone of a violating subnet. '),
  ),
  'TargetViolationReason?': type(TargetViolationReasonSchema).and(
    type('unknown').describe('The reason the resource has this violation, if one is available. '),
  ),
}).describe(
  "Violation detail for Network Firewall for an Availability Zone that's missing the expected Firewall Manager managed subnet.",
)

export type NetworkFirewallMissingSubnetViolation =
  typeof NetworkFirewallMissingSubnetViolationSchema.infer

export const NetworkFirewallMissingExpectedRTViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe("The ID of the Network Firewall or VPC resource that's in violation."),
  ),
  'VPC?': type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID of the VPC associated with a violating subnet.'),
  ),
  'AvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('The Availability Zone of a violating subnet. '),
  ),
  'CurrentRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "The resource ID of the current route table that's associated with the subnet, if one is available.",
    ),
  ),
  'ExpectedRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The resource ID of the route table that should be associated with the subnet.',
    ),
  ),
}).describe(
  "Violation detail for Network Firewall for a subnet that's not associated to the expected Firewall Manager managed route table.",
)

export type NetworkFirewallMissingExpectedRTViolation =
  typeof NetworkFirewallMissingExpectedRTViolationSchema.infer

export const NetworkFirewallResourceNameSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type NetworkFirewallResourceName = typeof NetworkFirewallResourceNameSchema.infer

export const StatelessRuleGroupPrioritySchema = type(
  'number.integer >= 1 & number.integer <= 65535',
)

export type StatelessRuleGroupPriority = typeof StatelessRuleGroupPrioritySchema.infer

export const StatelessRuleGroupSchema = type({
  'RuleGroupName?': type(NetworkFirewallResourceNameSchema).and(
    type('unknown').describe('The name of the rule group.'),
  ),
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID of the rule group.'),
  ),
  'Priority?': type(StatelessRuleGroupPrioritySchema).and(
    type('unknown').describe(
      'The priority of the rule group. Network Firewall evaluates the stateless rule groups in a firewall policy starting from the lowest priority setting. ',
    ),
  ),
}).describe(
  'Network Firewall stateless rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
)

export type StatelessRuleGroup = typeof StatelessRuleGroupSchema.infer

export const StatelessRuleGroupListSchema = type(StatelessRuleGroupSchema).array()

export type StatelessRuleGroupList = typeof StatelessRuleGroupListSchema.infer

export const NetworkFirewallActionSchema = type('string')
  .and(/^[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type NetworkFirewallAction = typeof NetworkFirewallActionSchema.infer

export const NetworkFirewallActionListSchema = type(NetworkFirewallActionSchema).array()

export type NetworkFirewallActionList = typeof NetworkFirewallActionListSchema.infer

export const PriorityNumberSchema = type('number.integer')

export type PriorityNumber = typeof PriorityNumberSchema.infer

export const NetworkFirewallOverrideActionSchema = type("'DROP_TO_ALERT'")

export type NetworkFirewallOverrideAction = typeof NetworkFirewallOverrideActionSchema.infer

export const NetworkFirewallStatefulRuleGroupOverrideSchema = type({
  'Action?': type(NetworkFirewallOverrideActionSchema).and(
    type('unknown').describe(
      'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
    ),
  ),
}).describe(
  'The setting that allows the policy owner to change the behavior of the rule group within a policy.',
)

export type NetworkFirewallStatefulRuleGroupOverride =
  typeof NetworkFirewallStatefulRuleGroupOverrideSchema.infer

export const StatefulRuleGroupSchema = type({
  'RuleGroupName?': type(NetworkFirewallResourceNameSchema).and(
    type('unknown').describe('The name of the rule group.'),
  ),
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID of the rule group.'),
  ),
  'Priority?': type(PriorityNumberSchema).and(
    type('unknown').describe(
      "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single Network Firewall firewall policy. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p> Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy. For information about </p> <p> You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
    ),
  ),
  'Override?': type(NetworkFirewallStatefulRuleGroupOverrideSchema).and(
    type('unknown').describe(
      'The action that allows the policy owner to override the behavior of the rule group within a policy.',
    ),
  ),
}).describe(
  'Network Firewall stateful rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
)

export type StatefulRuleGroup = typeof StatefulRuleGroupSchema.infer

export const StatefulRuleGroupListSchema = type(StatefulRuleGroupSchema).array()

export type StatefulRuleGroupList = typeof StatefulRuleGroupListSchema.infer

export const RuleOrderSchema = type("'STRICT_ORDER' | 'DEFAULT_ACTION_ORDER'")

export type RuleOrder = typeof RuleOrderSchema.infer

export const StatefulEngineOptionsSchema = type({
  'RuleOrder?': type(RuleOrderSchema).and(
    type('unknown').describe(
      'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>.',
    ),
  ),
}).describe(
  'Configuration settings for the handling of the stateful rule groups in a Network Firewall firewall policy.',
)

export type StatefulEngineOptions = typeof StatefulEngineOptionsSchema.infer

export const NetworkFirewallPolicyDescriptionSchema = type({
  'StatelessRuleGroups?': type(StatelessRuleGroupListSchema).and(
    type('unknown').describe(
      'The stateless rule groups that are used in the Network Firewall firewall policy. ',
    ),
  ),
  'StatelessDefaultActions?': type(NetworkFirewallActionListSchema).and(
    type('unknown').describe(
      "The actions to take on packets that don't match any of the stateless rule groups. ",
    ),
  ),
  'StatelessFragmentDefaultActions?': type(NetworkFirewallActionListSchema).and(
    type('unknown').describe(
      "The actions to take on packet fragments that don't match any of the stateless rule groups. ",
    ),
  ),
  'StatelessCustomActions?': type(NetworkFirewallActionListSchema).and(
    type('unknown').describe(
      'Names of custom actions that are available for use in the stateless default actions settings.',
    ),
  ),
  'StatefulRuleGroups?': type(StatefulRuleGroupListSchema).and(
    type('unknown').describe(
      'The stateful rule groups that are used in the Network Firewall firewall policy. ',
    ),
  ),
  'StatefulDefaultActions?': type(NetworkFirewallActionListSchema).and(
    type('unknown').describe(
      "<p>The default actions to take on a packet that doesn't match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p> Valid values of the stateful default action: </p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul>",
    ),
  ),
  'StatefulEngineOptions?': type(StatefulEngineOptionsSchema).and(
    type('unknown').describe(
      'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
    ),
  ),
}).describe('The definition of the Network Firewall firewall policy.')

export type NetworkFirewallPolicyDescription = typeof NetworkFirewallPolicyDescriptionSchema.infer

export const NetworkFirewallPolicyModifiedViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe("The ID of the Network Firewall or VPC resource that's in violation."),
  ),
  'CurrentPolicyDescription?': type(NetworkFirewallPolicyDescriptionSchema).and(
    type('unknown').describe("The policy that's currently in use in the individual account. "),
  ),
  'ExpectedPolicyDescription?': type(NetworkFirewallPolicyDescriptionSchema).and(
    type('unknown').describe(
      'The policy that should be in use in the individual account in order to be compliant. ',
    ),
  ),
}).describe(
  'Violation detail for Network Firewall for a firewall policy that has a different <a>NetworkFirewallPolicyDescription</a> than is required by the Firewall Manager policy. ',
)

export type NetworkFirewallPolicyModifiedViolation =
  typeof NetworkFirewallPolicyModifiedViolationSchema.infer

export const DestinationTypeSchema = type("'IPV4' | 'IPV6' | 'PREFIX_LIST'")

export type DestinationType = typeof DestinationTypeSchema.infer

export const TargetTypeSchema = type(
  "'GATEWAY' | 'CARRIER_GATEWAY' | 'INSTANCE' | 'LOCAL_GATEWAY' | 'NAT_GATEWAY' | 'NETWORK_INTERFACE' | 'VPC_ENDPOINT' | 'VPC_PEERING_CONNECTION' | 'EGRESS_ONLY_INTERNET_GATEWAY' | 'TRANSIT_GATEWAY'",
)

export type TargetType = typeof TargetTypeSchema.infer

export const RouteSchema = type({
  'DestinationType?': type(DestinationTypeSchema).and(
    type('unknown').describe('The type of destination for the route.'),
  ),
  'TargetType?': type(TargetTypeSchema).and(
    type('unknown').describe('The type of target for the route.'),
  ),
  'Destination?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('The destination of the route.'),
  ),
  'Target?': type(LengthBoundedStringSchema).and(type('unknown').describe("The route's target.")),
}).describe('Describes a route in a route table.')

export type Route = typeof RouteSchema.infer

export const RoutesSchema = type(RouteSchema).array()

export type Routes = typeof RoutesSchema.infer

export const LengthBoundedStringListSchema = type(LengthBoundedStringSchema).array()

export type LengthBoundedStringList = typeof LengthBoundedStringListSchema.infer

export const ExpectedRouteSchema = type({
  'IpV4Cidr?': type(CIDRSchema).and(
    type('unknown').describe('Information about the IPv4 CIDR block.'),
  ),
  'PrefixListId?': type(CIDRSchema).and(
    type('unknown').describe('Information about the ID of the prefix list for the route.'),
  ),
  'IpV6Cidr?': type(CIDRSchema).and(
    type('unknown').describe('Information about the IPv6 CIDR block.'),
  ),
  'ContributingSubnets?': type(ResourceIdListSchema).and(
    type('unknown').describe('Information about the contributing subnets.'),
  ),
  'AllowedTargets?': type(LengthBoundedStringListSchema).and(
    type('unknown').describe('Information about the allowed targets.'),
  ),
  'RouteTableId?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the route table ID.'),
  ),
}).describe('Information about the expected route in the route table.')

export type ExpectedRoute = typeof ExpectedRouteSchema.infer

export const ExpectedRoutesSchema = type(ExpectedRouteSchema).array()

export type ExpectedRoutes = typeof ExpectedRoutesSchema.infer

export const NetworkFirewallInternetTrafficNotInspectedViolationSchema = type({
  'SubnetId?': type(ResourceIdSchema).and(type('unknown').describe('The subnet ID.')),
  'SubnetAvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('The subnet Availability Zone.'),
  ),
  'RouteTableId?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the route table ID.'),
  ),
  'ViolatingRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The route or routes that are in violation.'),
  ),
  'IsRouteTableUsedInDifferentAZ?': type(BooleanSchema).and(
    type('unknown').describe(
      'Information about whether the route table is used in another Availability Zone.',
    ),
  ),
  'CurrentFirewallSubnetRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the subnet route table for the current firewall.'),
  ),
  'ExpectedFirewallEndpoint?': type(ResourceIdSchema).and(
    type('unknown').describe('The expected endpoint for the current firewall.'),
  ),
  'FirewallSubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The firewall subnet ID.'),
  ),
  'ExpectedFirewallSubnetRoutes?': type(ExpectedRoutesSchema).and(
    type('unknown').describe('The firewall subnet routes that are expected.'),
  ),
  'ActualFirewallSubnetRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The actual firewall subnet routes.'),
  ),
  'InternetGatewayId?': type(ResourceIdSchema).and(
    type('unknown').describe('The internet gateway ID.'),
  ),
  'CurrentInternetGatewayRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe('The current route table for the internet gateway.'),
  ),
  'ExpectedInternetGatewayRoutes?': type(ExpectedRoutesSchema).and(
    type('unknown').describe('The internet gateway routes that are expected.'),
  ),
  'ActualInternetGatewayRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The actual internet gateway routes.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(type('unknown').describe('Information about the VPC ID.')),
}).describe(
  "Violation detail for the subnet for which internet traffic that hasn't been inspected.",
)

export type NetworkFirewallInternetTrafficNotInspectedViolation =
  typeof NetworkFirewallInternetTrafficNotInspectedViolationSchema.infer

export const NetworkFirewallInvalidRouteConfigurationViolationSchema = type({
  'AffectedSubnets?': type(ResourceIdListSchema).and(
    type('unknown').describe('The subnets that are affected.'),
  ),
  'RouteTableId?': type(ResourceIdSchema).and(type('unknown').describe('The route table ID.')),
  'IsRouteTableUsedInDifferentAZ?': type(BooleanSchema).and(
    type('unknown').describe(
      'Information about whether the route table is used in another Availability Zone.',
    ),
  ),
  'ViolatingRoute?': type(RouteSchema).and(
    type('unknown').describe("The route that's in violation."),
  ),
  'CurrentFirewallSubnetRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe('The subnet route table for the current firewall.'),
  ),
  'ExpectedFirewallEndpoint?': type(ResourceIdSchema).and(
    type('unknown').describe("The firewall endpoint that's expected."),
  ),
  'ActualFirewallEndpoint?': type(ResourceIdSchema).and(
    type('unknown').describe('The actual firewall endpoint.'),
  ),
  'ExpectedFirewallSubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The expected subnet ID for the firewall.'),
  ),
  'ActualFirewallSubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The actual subnet ID for the firewall.'),
  ),
  'ExpectedFirewallSubnetRoutes?': type(ExpectedRoutesSchema).and(
    type('unknown').describe('The firewall subnet routes that are expected.'),
  ),
  'ActualFirewallSubnetRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The actual firewall subnet routes that are expected.'),
  ),
  'InternetGatewayId?': type(ResourceIdSchema).and(
    type('unknown').describe('The internet gateway ID.'),
  ),
  'CurrentInternetGatewayRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe('The route table for the current internet gateway.'),
  ),
  'ExpectedInternetGatewayRoutes?': type(ExpectedRoutesSchema).and(
    type('unknown').describe('The expected routes for the internet gateway.'),
  ),
  'ActualInternetGatewayRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The actual internet gateway routes.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(type('unknown').describe('Information about the VPC ID.')),
}).describe(
  "Violation detail for the improperly configured subnet route. It's possible there is a missing route table route, or a configuration that causes traffic to cross an Availability Zone boundary.",
)

export type NetworkFirewallInvalidRouteConfigurationViolation =
  typeof NetworkFirewallInvalidRouteConfigurationViolationSchema.infer

export const NetworkFirewallBlackHoleRouteDetectedViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('The subnet that has an inactive state.'),
  ),
  'RouteTableId?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the route table ID.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(type('unknown').describe('Information about the VPC ID.')),
  'ViolatingRoutes?': type(RoutesSchema).and(
    type('unknown').describe('Information about the route or routes that are in violation.'),
  ),
}).describe(
  'Violation detail for an internet gateway route with an inactive state in the customer subnet route table or Network Firewall subnet route table.',
)

export type NetworkFirewallBlackHoleRouteDetectedViolation =
  typeof NetworkFirewallBlackHoleRouteDetectedViolationSchema.infer

export const NetworkFirewallUnexpectedFirewallRoutesViolationSchema = type({
  'FirewallSubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The subnet ID for the firewall.'),
  ),
  'ViolatingRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The routes that are in violation.'),
  ),
  'RouteTableId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the route table.'),
  ),
  'FirewallEndpoint?': type(ResourceIdSchema).and(
    type('unknown').describe('The endpoint of the firewall.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(type('unknown').describe('Information about the VPC ID.')),
}).describe("Violation detail for an unexpected route that's present in a route table.")

export type NetworkFirewallUnexpectedFirewallRoutesViolation =
  typeof NetworkFirewallUnexpectedFirewallRoutesViolationSchema.infer

export const NetworkFirewallUnexpectedGatewayRoutesViolationSchema = type({
  'GatewayId?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the gateway ID.'),
  ),
  'ViolatingRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The routes that are in violation.'),
  ),
  'RouteTableId?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the route table.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(type('unknown').describe('Information about the VPC ID.')),
}).describe('Violation detail for an unexpected gateway route that’s present in a route table.')

export type NetworkFirewallUnexpectedGatewayRoutesViolation =
  typeof NetworkFirewallUnexpectedGatewayRoutesViolationSchema.infer

export const NetworkFirewallMissingExpectedRoutesViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('The target of the violation.'),
  ),
  'ExpectedRoutes?': type(ExpectedRoutesSchema).and(
    type('unknown').describe('The expected routes.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(type('unknown').describe('Information about the VPC ID.')),
}).describe('Violation detail for an expected route missing in Network Firewall.')

export type NetworkFirewallMissingExpectedRoutesViolation =
  typeof NetworkFirewallMissingExpectedRoutesViolationSchema.infer

export const DnsRuleGroupPrioritySchema = type('number.integer >= 0 & number.integer <= 10000')

export type DnsRuleGroupPriority = typeof DnsRuleGroupPrioritySchema.infer

export const DnsRuleGroupPrioritiesSchema = type(DnsRuleGroupPrioritySchema).array()

export type DnsRuleGroupPriorities = typeof DnsRuleGroupPrioritiesSchema.infer

export const DnsRuleGroupPriorityConflictViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('Information about the VPC ID. '),
  ),
  'ViolationTargetDescription?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      "A description of the violation that specifies the VPC and the rule group that's already associated with it.",
    ),
  ),
  'ConflictingPriority?': type(DnsRuleGroupPrioritySchema).and(
    type('unknown').describe('The priority setting of the two conflicting rule groups.'),
  ),
  'ConflictingPolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe(
      "The ID of the Firewall Manager DNS Firewall policy that was already applied to the VPC. This policy contains the rule group that's already associated with the VPC. ",
    ),
  ),
  'UnavailablePriorities?': type(DnsRuleGroupPrioritiesSchema).and(
    type('unknown').describe(
      "The priorities of rule groups that are already associated with the VPC. To retry your operation, choose priority settings that aren't in this list for the rule groups in your new DNS Firewall policy. ",
    ),
  ),
}).describe(
  "A rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
)

export type DnsRuleGroupPriorityConflictViolation =
  typeof DnsRuleGroupPriorityConflictViolationSchema.infer

export const DnsDuplicateRuleGroupViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('Information about the VPC ID. '),
  ),
  'ViolationTargetDescription?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'A description of the violation that specifies the rule group and VPC.',
    ),
  ),
}).describe(
  "A DNS Firewall rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
)

export type DnsDuplicateRuleGroupViolation = typeof DnsDuplicateRuleGroupViolationSchema.infer

export const BasicIntegerSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type BasicInteger = typeof BasicIntegerSchema.infer

export const DnsRuleGroupLimitExceededViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe('Information about the VPC ID. '),
  ),
  'ViolationTargetDescription?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'A description of the violation that specifies the rule group and VPC.',
    ),
  ),
  'NumberOfRuleGroupsAlreadyAssociated?': type(BasicIntegerSchema).and(
    type('unknown').describe('The number of rule groups currently associated with the VPC. '),
  ),
}).describe(
  'The VPC that Firewall Manager was applying a DNS Fireall policy to reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed due to the limit. ',
)

export type DnsRuleGroupLimitExceededViolation =
  typeof DnsRuleGroupLimitExceededViolationSchema.infer

export const ActionTargetSchema = type({
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the remediation target.'),
  ),
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of the remediation action target.'),
  ),
}).describe('Describes a remediation action target.')

export type ActionTarget = typeof ActionTargetSchema.infer

export const EC2CreateRouteActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of CreateRoute action in Amazon EC2.'),
  ),
  'DestinationCidrBlock?': type(CIDRSchema).and(
    type('unknown').describe(
      'Information about the IPv4 CIDR address block used for the destination match.',
    ),
  ),
  'DestinationPrefixListId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'Information about the ID of a prefix list used for the destination match.',
    ),
  ),
  'DestinationIpv6CidrBlock?': type(CIDRSchema).and(
    type('unknown').describe('Information about the IPv6 CIDR block destination.'),
  ),
  'VpcEndpointId?': type(ActionTargetSchema).and(
    type('unknown').describe(
      'Information about the ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.',
    ),
  ),
  'GatewayId?': type(ActionTargetSchema).and(
    type('unknown').describe(
      'Information about the ID of an internet gateway or virtual private gateway attached to your VPC.',
    ),
  ),
  RouteTableId: type(ActionTargetSchema).and(
    type('unknown').describe('Information about the ID of the route table for the route.'),
  ),
}).describe('Information about the CreateRoute action in Amazon EC2.')

export type EC2CreateRouteAction = typeof EC2CreateRouteActionSchema.infer

export const EC2ReplaceRouteActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of the ReplaceRoute action in Amazon EC2.'),
  ),
  'DestinationCidrBlock?': type(CIDRSchema).and(
    type('unknown').describe(
      'Information about the IPv4 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
    ),
  ),
  'DestinationPrefixListId?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the ID of the prefix list for the route.'),
  ),
  'DestinationIpv6CidrBlock?': type(CIDRSchema).and(
    type('unknown').describe(
      'Information about the IPv6 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
    ),
  ),
  'GatewayId?': type(ActionTargetSchema).and(
    type('unknown').describe(
      'Information about the ID of an internet gateway or virtual private gateway.',
    ),
  ),
  RouteTableId: type(ActionTargetSchema).and(
    type('unknown').describe('Information about the ID of the route table.'),
  ),
}).describe('Information about the ReplaceRoute action in Amazon EC2.')

export type EC2ReplaceRouteAction = typeof EC2ReplaceRouteActionSchema.infer

export const EC2DeleteRouteActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of the DeleteRoute action.'),
  ),
  'DestinationCidrBlock?': type(CIDRSchema).and(
    type('unknown').describe(
      'Information about the IPv4 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
    ),
  ),
  'DestinationPrefixListId?': type(ResourceIdSchema).and(
    type('unknown').describe('Information about the ID of the prefix list for the route.'),
  ),
  'DestinationIpv6CidrBlock?': type(CIDRSchema).and(
    type('unknown').describe(
      'Information about the IPv6 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
    ),
  ),
  RouteTableId: type(ActionTargetSchema).and(
    type('unknown').describe('Information about the ID of the route table.'),
  ),
}).describe('Information about the DeleteRoute action in Amazon EC2.')

export type EC2DeleteRouteAction = typeof EC2DeleteRouteActionSchema.infer

export const EC2CopyRouteTableActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'A description of the copied EC2 route table that is associated with the remediation action.',
    ),
  ),
  VpcId: type(ActionTargetSchema).and(
    type('unknown').describe(
      'The VPC ID of the copied EC2 route table that is associated with the remediation action.',
    ),
  ),
  RouteTableId: type(ActionTargetSchema).and(
    type('unknown').describe(
      'The ID of the copied EC2 route table that is associated with the remediation action.',
    ),
  ),
}).describe('An action that copies the EC2 route table for use in remediation.')

export type EC2CopyRouteTableAction = typeof EC2CopyRouteTableActionSchema.infer

export const EC2ReplaceRouteTableAssociationActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'A description of the ReplaceRouteTableAssociation action in Amazon EC2.',
    ),
  ),
  AssociationId: type(ActionTargetSchema).and(
    type('unknown').describe('Information about the association ID.'),
  ),
  RouteTableId: type(ActionTargetSchema).and(
    type('unknown').describe(
      'Information about the ID of the new route table to associate with the subnet.',
    ),
  ),
}).describe('Information about the ReplaceRouteTableAssociation action in Amazon EC2.')

export type EC2ReplaceRouteTableAssociationAction =
  typeof EC2ReplaceRouteTableAssociationActionSchema.infer

export const EC2AssociateRouteTableActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'A description of the EC2 route table that is associated with the remediation action.',
    ),
  ),
  RouteTableId: type(ActionTargetSchema).and(
    type('unknown').describe(
      'The ID of the EC2 route table that is associated with the remediation action.',
    ),
  ),
  'SubnetId?': type(ActionTargetSchema).and(
    type('unknown').describe(
      'The ID of the subnet for the EC2 route table that is associated with the remediation action.',
    ),
  ),
  'GatewayId?': type(ActionTargetSchema).and(
    type('unknown').describe(
      'The ID of the gateway to be used with the EC2 route table that is associated with the remediation action.',
    ),
  ),
}).describe(
  'The action of associating an EC2 resource, such as a subnet or internet gateway, with a route table.',
)

export type EC2AssociateRouteTableAction = typeof EC2AssociateRouteTableActionSchema.infer

export const EC2CreateRouteTableActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of the CreateRouteTable action.'),
  ),
  VpcId: type(ActionTargetSchema).and(
    type('unknown').describe('Information about the ID of a VPC.'),
  ),
}).describe('Information about the CreateRouteTable action in Amazon EC2.')

export type EC2CreateRouteTableAction = typeof EC2CreateRouteTableActionSchema.infer

export const FMSPolicyUpdateFirewallCreationConfigActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('Describes the remedial action.'),
  ),
  'FirewallCreationConfig?': type(ManagedServiceDataSchema).and(
    type('unknown').describe(
      'A <code>FirewallCreationConfig</code> that you can copy into your current policy\'s <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_SecurityServicePolicyData.html">SecurityServiceData</a> in order to remedy scope violations.',
    ),
  ),
}).describe(
  "Contains information about the actions that you can take to remediate scope violations caused by your policy's <code>FirewallCreationConfig</code>. <code>FirewallCreationConfig</code> is an optional configuration that you can use to choose which Availability Zones Firewall Manager creates Network Firewall endpoints in.",
)

export type FMSPolicyUpdateFirewallCreationConfigAction =
  typeof FMSPolicyUpdateFirewallCreationConfigActionSchema.infer

export const RemediationActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of a remediation action.'),
  ),
  'EC2CreateRouteAction?': type(EC2CreateRouteActionSchema).and(
    type('unknown').describe('Information about the CreateRoute action in the Amazon EC2 API.'),
  ),
  'EC2ReplaceRouteAction?': type(EC2ReplaceRouteActionSchema).and(
    type('unknown').describe('Information about the ReplaceRoute action in the Amazon EC2 API.'),
  ),
  'EC2DeleteRouteAction?': type(EC2DeleteRouteActionSchema).and(
    type('unknown').describe('Information about the DeleteRoute action in the Amazon EC2 API.'),
  ),
  'EC2CopyRouteTableAction?': type(EC2CopyRouteTableActionSchema).and(
    type('unknown').describe('Information about the CopyRouteTable action in the Amazon EC2 API.'),
  ),
  'EC2ReplaceRouteTableAssociationAction?': type(EC2ReplaceRouteTableAssociationActionSchema).and(
    type('unknown').describe(
      'Information about the ReplaceRouteTableAssociation action in the Amazon EC2 API.',
    ),
  ),
  'EC2AssociateRouteTableAction?': type(EC2AssociateRouteTableActionSchema).and(
    type('unknown').describe(
      'Information about the AssociateRouteTable action in the Amazon EC2 API.',
    ),
  ),
  'EC2CreateRouteTableAction?': type(EC2CreateRouteTableActionSchema).and(
    type('unknown').describe(
      'Information about the CreateRouteTable action in the Amazon EC2 API.',
    ),
  ),
  'FMSPolicyUpdateFirewallCreationConfigAction?': type(
    FMSPolicyUpdateFirewallCreationConfigActionSchema,
  ).and(
    type('unknown').describe('The remedial action to take when updating a firewall configuration.'),
  ),
}).describe('Information about an individual action you can take to remediate a violation.')

export type RemediationAction = typeof RemediationActionSchema.infer

export const RemediationActionWithOrderSchema = type({
  'RemediationAction?': type(RemediationActionSchema).and(
    type('unknown').describe('Information about an action you can take to remediate a violation.'),
  ),
  'Order?': type(BasicIntegerSchema).and(
    type('unknown').describe('The order of the remediation actions in the list.'),
  ),
}).describe('An ordered list of actions you can take to remediate a violation.')

export type RemediationActionWithOrder = typeof RemediationActionWithOrderSchema.infer

export const OrderedRemediationActionsSchema = type(RemediationActionWithOrderSchema).array()

export type OrderedRemediationActions = typeof OrderedRemediationActionsSchema.infer

export const PossibleRemediationActionSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of the list of remediation actions.'),
  ),
  OrderedRemediationActions: type(OrderedRemediationActionsSchema).and(
    type('unknown').describe('The ordered list of remediation actions.'),
  ),
  'IsDefaultAction?': type(BooleanSchema).and(
    type('unknown').describe('Information about whether an action is taken by default.'),
  ),
}).describe('A list of remediation actions.')

export type PossibleRemediationAction = typeof PossibleRemediationActionSchema.infer

export const PossibleRemediationActionListSchema = type(PossibleRemediationActionSchema).array()

export type PossibleRemediationActionList = typeof PossibleRemediationActionListSchema.infer

export const PossibleRemediationActionsSchema = type({
  'Description?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('A description of the possible remediation actions list.'),
  ),
  'Actions?': type(PossibleRemediationActionListSchema).and(
    type('unknown').describe('Information about the actions.'),
  ),
}).describe(
  'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
)

export type PossibleRemediationActions = typeof PossibleRemediationActionsSchema.infer

export const FirewallSubnetIsOutOfScopeViolationSchema = type({
  'FirewallSubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the firewall subnet that violates the policy scope.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(
    type('unknown').describe('The VPC ID of the firewall subnet that violates the policy scope.'),
  ),
  'SubnetAvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'The Availability Zone of the firewall subnet that violates the policy scope.',
    ),
  ),
  'SubnetAvailabilityZoneId?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      'The Availability Zone ID of the firewall subnet that violates the policy scope.',
    ),
  ),
  'VpcEndpointId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The VPC endpoint ID of the firewall subnet that violates the policy scope.',
    ),
  ),
}).describe('Contains details about the firewall subnet that violates the policy scope.')

export type FirewallSubnetIsOutOfScopeViolation =
  typeof FirewallSubnetIsOutOfScopeViolationSchema.infer

export const RouteHasOutOfScopeEndpointViolationSchema = type({
  'SubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the subnet associated with the route that violates the policy scope.',
    ),
  ),
  'VpcId?': type(ResourceIdSchema).and(
    type('unknown').describe('The VPC ID of the route that violates the policy scope.'),
  ),
  'RouteTableId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the route table.'),
  ),
  'ViolatingRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The list of routes that violate the route table.'),
  ),
  'SubnetAvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe("The subnet's Availability Zone."),
  ),
  'SubnetAvailabilityZoneId?': type(LengthBoundedStringSchema).and(
    type('unknown').describe("The ID of the subnet's Availability Zone."),
  ),
  'CurrentFirewallSubnetRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe('The route table associated with the current firewall subnet.'),
  ),
  'FirewallSubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the firewall subnet.'),
  ),
  'FirewallSubnetRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The list of firewall subnet routes.'),
  ),
  'InternetGatewayId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the Internet Gateway.'),
  ),
  'CurrentInternetGatewayRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe('The current route table associated with the Internet Gateway.'),
  ),
  'InternetGatewayRoutes?': type(RoutesSchema).and(
    type('unknown').describe('The routes in the route table associated with the Internet Gateway.'),
  ),
}).describe('Contains details about the route endpoint that violates the policy scope.')

export type RouteHasOutOfScopeEndpointViolation =
  typeof RouteHasOutOfScopeEndpointViolationSchema.infer

export const ThirdPartyFirewallMissingFirewallViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe("The ID of the third-party firewall that's causing the violation."),
  ),
  'VPC?': type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID of the VPC associated with a third-party firewall.'),
  ),
  'AvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      "The Availability Zone of the third-party firewall that's causing the violation.",
    ),
  ),
  'TargetViolationReason?': type(TargetViolationReasonSchema).and(
    type('unknown').describe(
      'The reason the resource is causing this violation, if a reason is available.',
    ),
  ),
}).describe(
  "The violation details about a third-party firewall's subnet that doesn't have a Firewall Manager managed firewall in its VPC.",
)

export type ThirdPartyFirewallMissingFirewallViolation =
  typeof ThirdPartyFirewallMissingFirewallViolationSchema.infer

export const ThirdPartyFirewallMissingSubnetViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe(
      "The ID of the third-party firewall or VPC resource that's causing the violation.",
    ),
  ),
  'VPC?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "The resource ID of the VPC associated with a subnet that's causing the violation.",
    ),
  ),
  'AvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe("The Availability Zone of a subnet that's causing the violation."),
  ),
  'TargetViolationReason?': type(TargetViolationReasonSchema).and(
    type('unknown').describe(
      'The reason the resource is causing the violation, if a reason is available.',
    ),
  ),
}).describe(
  "The violation details for a third-party firewall for an Availability Zone that's missing the Firewall Manager managed subnet.",
)

export type ThirdPartyFirewallMissingSubnetViolation =
  typeof ThirdPartyFirewallMissingSubnetViolationSchema.infer

export const ThirdPartyFirewallMissingExpectedRouteTableViolationSchema = type({
  'ViolationTarget?': type(ViolationTargetSchema).and(
    type('unknown').describe(
      "The ID of the third-party firewall or VPC resource that's causing the violation.",
    ),
  ),
  'VPC?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "The resource ID of the VPC associated with a fireawll subnet that's causing the violation.",
    ),
  ),
  'AvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe(
      "The Availability Zone of the firewall subnet that's causing the violation.",
    ),
  ),
  'CurrentRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe(
      "The resource ID of the current route table that's associated with the subnet, if one is available.",
    ),
  ),
  'ExpectedRouteTable?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The resource ID of the route table that should be associated with the subnet.',
    ),
  ),
}).describe(
  "The violation details for a third-party firewall that's not associated with an Firewall Manager managed route table.",
)

export type ThirdPartyFirewallMissingExpectedRouteTableViolation =
  typeof ThirdPartyFirewallMissingExpectedRouteTableViolationSchema.infer

export const FirewallSubnetMissingVPCEndpointViolationSchema = type({
  'FirewallSubnetId?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the firewall that this VPC endpoint is associated with.'),
  ),
  'VpcId?': type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID of the VPC associated with the deleted VPC subnet.'),
  ),
  'SubnetAvailabilityZone?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('The name of the Availability Zone of the deleted VPC subnet.'),
  ),
  'SubnetAvailabilityZoneId?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('The ID of the Availability Zone of the deleted VPC subnet.'),
  ),
}).describe("The violation details for a firewall subnet's VPC endpoint that's deleted or missing.")

export type FirewallSubnetMissingVPCEndpointViolation =
  typeof FirewallSubnetMissingVPCEndpointViolationSchema.infer

export const ResourceViolationSchema = type({
  'AwsVPCSecurityGroupViolation?': type(AwsVPCSecurityGroupViolationSchema).and(
    type('unknown').describe('Violation detail for security groups.'),
  ),
  'AwsEc2NetworkInterfaceViolation?': type(AwsEc2NetworkInterfaceViolationSchema).and(
    type('unknown').describe('Violation detail for a network interface.'),
  ),
  'AwsEc2InstanceViolation?': type(AwsEc2InstanceViolationSchema).and(
    type('unknown').describe('Violation detail for an EC2 instance.'),
  ),
  'NetworkFirewallMissingFirewallViolation?': type(
    NetworkFirewallMissingFirewallViolationSchema,
  ).and(
    type('unknown').describe(
      'Violation detail for an Network Firewall policy that indicates that a subnet has no Firewall Manager managed firewall in its VPC. ',
    ),
  ),
  'NetworkFirewallMissingSubnetViolation?': type(NetworkFirewallMissingSubnetViolationSchema).and(
    type('unknown').describe(
      'Violation detail for an Network Firewall policy that indicates that an Availability Zone is missing the expected Firewall Manager managed subnet.',
    ),
  ),
  'NetworkFirewallMissingExpectedRTViolation?': type(
    NetworkFirewallMissingExpectedRTViolationSchema,
  ).and(
    type('unknown').describe(
      'Violation detail for an Network Firewall policy that indicates that a subnet is not associated with the expected Firewall Manager managed route table. ',
    ),
  ),
  'NetworkFirewallPolicyModifiedViolation?': type(NetworkFirewallPolicyModifiedViolationSchema).and(
    type('unknown').describe(
      'Violation detail for an Network Firewall policy that indicates that a firewall policy in an individual account has been modified in a way that makes it noncompliant. For example, the individual account owner might have deleted a rule group, changed the priority of a stateless rule group, or changed a policy default action.',
    ),
  ),
  'NetworkFirewallInternetTrafficNotInspectedViolation?': type(
    NetworkFirewallInternetTrafficNotInspectedViolationSchema,
  ).and(
    type('unknown').describe(
      "Violation detail for the subnet for which internet traffic hasn't been inspected.",
    ),
  ),
  'NetworkFirewallInvalidRouteConfigurationViolation?': type(
    NetworkFirewallInvalidRouteConfigurationViolationSchema,
  ).and(type('unknown').describe('The route configuration is invalid.')),
  'NetworkFirewallBlackHoleRouteDetectedViolation?':
    NetworkFirewallBlackHoleRouteDetectedViolationSchema,
  'NetworkFirewallUnexpectedFirewallRoutesViolation?': type(
    NetworkFirewallUnexpectedFirewallRoutesViolationSchema,
  ).and(type('unknown').describe("There's an unexpected firewall route.")),
  'NetworkFirewallUnexpectedGatewayRoutesViolation?': type(
    NetworkFirewallUnexpectedGatewayRoutesViolationSchema,
  ).and(type('unknown').describe("There's an unexpected gateway route.")),
  'NetworkFirewallMissingExpectedRoutesViolation?': type(
    NetworkFirewallMissingExpectedRoutesViolationSchema,
  ).and(type('unknown').describe('Expected routes are missing from Network Firewall.')),
  'DnsRuleGroupPriorityConflictViolation?': type(DnsRuleGroupPriorityConflictViolationSchema).and(
    type('unknown').describe(
      "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
    ),
  ),
  'DnsDuplicateRuleGroupViolation?': type(DnsDuplicateRuleGroupViolationSchema).and(
    type('unknown').describe(
      "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
    ),
  ),
  'DnsRuleGroupLimitExceededViolation?': type(DnsRuleGroupLimitExceededViolationSchema).and(
    type('unknown').describe(
      'Violation detail for a DNS Firewall policy that indicates that the VPC reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed. ',
    ),
  ),
  'PossibleRemediationActions?': type(PossibleRemediationActionsSchema).and(
    type('unknown').describe(
      'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
    ),
  ),
  'FirewallSubnetIsOutOfScopeViolation?': type(FirewallSubnetIsOutOfScopeViolationSchema).and(
    type('unknown').describe(
      'Contains details about the firewall subnet that violates the policy scope.',
    ),
  ),
  'RouteHasOutOfScopeEndpointViolation?': type(RouteHasOutOfScopeEndpointViolationSchema).and(
    type('unknown').describe(
      'Contains details about the route endpoint that violates the policy scope.',
    ),
  ),
  'ThirdPartyFirewallMissingFirewallViolation?': type(
    ThirdPartyFirewallMissingFirewallViolationSchema,
  ).and(
    type('unknown').describe(
      "The violation details for a third-party firewall that's been deleted.",
    ),
  ),
  'ThirdPartyFirewallMissingSubnetViolation?': type(
    ThirdPartyFirewallMissingSubnetViolationSchema,
  ).and(
    type('unknown').describe(
      "The violation details for a third-party firewall's subnet that's been deleted.",
    ),
  ),
  'ThirdPartyFirewallMissingExpectedRouteTableViolation?': type(
    ThirdPartyFirewallMissingExpectedRouteTableViolationSchema,
  ).and(
    type('unknown').describe(
      'The violation details for a third-party firewall that has the Firewall Manager managed route table that was associated with the third-party firewall has been deleted.',
    ),
  ),
  'FirewallSubnetMissingVPCEndpointViolation?': type(
    FirewallSubnetMissingVPCEndpointViolationSchema,
  ).and(
    type('unknown').describe(
      "The violation details for a third-party firewall's VPC endpoint subnet that was deleted.",
    ),
  ),
}).describe('Violation detail based on resource type.')

export type ResourceViolation = typeof ResourceViolationSchema.infer

export const ResourceViolationsSchema = type(ResourceViolationSchema).array()

export type ResourceViolations = typeof ResourceViolationsSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive. ',
    ),
  ),
}).describe(
  'A collection of key:value pairs associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const ViolationDetailSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the Firewall Manager policy that the violation details were requested for.',
    ),
  ),
  MemberAccount: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account that the violation details were requested for.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The resource ID that the violation details were requested for.'),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type that the violation details were requested for.'),
  ),
  ResourceViolations: type(ResourceViolationsSchema).and(
    type('unknown').describe('List of violations for the requested resource.'),
  ),
  'ResourceTags?': type(TagListSchema).and(
    type('unknown').describe('The <code>ResourceTag</code> objects associated with the resource.'),
  ),
  'ResourceDescription?': type(LengthBoundedStringSchema).and(
    type('unknown').describe('Brief description for the requested resource.'),
  ),
}).describe(
  'Violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.',
)

export type ViolationDetail = typeof ViolationDetailSchema.infer

export const GetViolationDetailsResponseSchema = type({
  'ViolationDetail?': type(ViolationDetailSchema).and(
    type('unknown').describe('Violation detail for a resource.'),
  ),
})

export type GetViolationDetailsResponse = typeof GetViolationDetailsResponseSchema.infer

export const GetViolationDetailsRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the Firewall Manager policy that you want the details for. This currently only supports security group content audit policies.',
    ),
  ),
  MemberAccount: type(AWSAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that you want the details for.'),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the resource that has violations.'),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. Supported resource types are: <code>AWS::EC2::Instance</code>, <code>AWS::EC2::NetworkInterface</code>, <code>AWS::EC2::SecurityGroup</code>, <code>AWS::NetworkFirewall::FirewallPolicy</code>, and <code>AWS::EC2::Subnet</code>. ',
    ),
  ),
})

export type GetViolationDetailsRequest = typeof GetViolationDetailsRequestSchema.infer

export const AdminAccountSummarySchema = type({
  'AdminAccount?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      "The Amazon Web Services account ID of the Firewall Manager administrator's account.",
    ),
  ),
  'DefaultAdmin?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that indicates if the administrator is the default administrator. If true, then this is the default administrator account. The default administrator can manage third-party firewalls and has full administrative scope. There is only one default administrator account per organization. For information about Firewall Manager default administrator accounts, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
    ),
  ),
  'Status?': type(OrganizationStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
    ),
  ),
}).describe('Contains high level information about the Firewall Manager administrator account.')

export type AdminAccountSummary = typeof AdminAccountSummarySchema.infer

export const AdminAccountSummaryListSchema = type(AdminAccountSummarySchema).array()

export type AdminAccountSummaryList = typeof AdminAccountSummaryListSchema.infer

export const ListAdminAccountsForOrganizationResponseSchema = type({
  'AdminAccounts?': type(AdminAccountSummaryListSchema).and(
    type('unknown').describe(
      'A list of Firewall Manager administrator accounts within the organization that were onboarded as administrators by <a>AssociateAdminAccount</a> or <a>PutAdminAccount</a>.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
})

export type ListAdminAccountsForOrganizationResponse =
  typeof ListAdminAccountsForOrganizationResponseSchema.infer

export const ListAdminAccountsForOrganizationRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListAdminAccountsForOrganizationRequest =
  typeof ListAdminAccountsForOrganizationRequestSchema.infer

export const ListAdminsManagingAccountResponseSchema = type({
  'AdminAccounts?': type(AccountIdListSchema).and(
    type('unknown').describe(
      'The list of accounts who manage member accounts within their <a>AdminScope</a>.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
})

export type ListAdminsManagingAccountResponse = typeof ListAdminsManagingAccountResponseSchema.infer

export const ListAdminsManagingAccountRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListAdminsManagingAccountRequest = typeof ListAdminsManagingAccountRequestSchema.infer

export const AppsListDataSummarySchema = type({
  'ListArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the applications list.'),
  ),
  'ListId?': type(ListIdSchema).and(type('unknown').describe('The ID of the applications list.')),
  'ListName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the applications list.'),
  ),
  'AppsList?': type(AppsListSchema).and(
    type('unknown').describe(
      'An array of <code>App</code> objects in the Firewall Manager applications list.',
    ),
  ),
}).describe('Details of the Firewall Manager applications list.')

export type AppsListDataSummary = typeof AppsListDataSummarySchema.infer

export const AppsListsDataSchema = type(AppsListDataSummarySchema).array()

export type AppsListsData = typeof AppsListsDataSchema.infer

export const ListAppsListsResponseSchema = type({
  'AppsLists?': type(AppsListsDataSchema).and(
    type('unknown').describe('An array of <code>AppsListDataSummary</code> objects.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
    ),
  ),
})

export type ListAppsListsResponse = typeof ListAppsListsResponseSchema.infer

export const ListAppsListsRequestSchema = type({
  'DefaultLists?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
    ),
  ),
  MaxResults: type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
    ),
  ),
})

export type ListAppsListsRequest = typeof ListAppsListsRequestSchema.infer

export const PolicyComplianceStatusTypeSchema = type("'COMPLIANT' | 'NON_COMPLIANT'")

export type PolicyComplianceStatusType = typeof PolicyComplianceStatusTypeSchema.infer

export const ResourceCountSchema = type('number.integer >= 0')

export type ResourceCount = typeof ResourceCountSchema.infer

export const EvaluationResultSchema = type({
  'ComplianceStatus?': type(PolicyComplianceStatusTypeSchema).and(
    type('unknown').describe(
      "Describes an Amazon Web Services account's compliance with the Firewall Manager policy.",
    ),
  ),
  'ViolatorCount?': type(ResourceCountSchema).and(
    type('unknown').describe(
      "The number of resources that are noncompliant with the specified policy. For WAF and Shield Advanced policies, a resource is considered noncompliant if it is not associated with the policy. For security group policies, a resource is considered noncompliant if it doesn't comply with the rules of the policy and remediation is disabled or not possible.",
    ),
  ),
  'EvaluationLimitExceeded?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates that over 100 resources are noncompliant with the Firewall Manager policy.',
    ),
  ),
}).describe(
  "Describes the compliance status for the account. An account is considered noncompliant if it includes resources that are not protected by the specified policy or that don't comply with the policy.",
)

export type EvaluationResult = typeof EvaluationResultSchema.infer

export const EvaluationResultsSchema = type(EvaluationResultSchema).array()

export type EvaluationResults = typeof EvaluationResultsSchema.infer

export const PolicyComplianceStatusSchema = type({
  'PolicyOwner?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account that created the Firewall Manager policy.',
    ),
  ),
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe('The ID of the Firewall Manager policy.'),
  ),
  'PolicyName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Firewall Manager policy.'),
  ),
  'MemberAccount?': type(AWSAccountIdSchema).and(
    type('unknown').describe('The member account ID.'),
  ),
  'EvaluationResults?': type(EvaluationResultsSchema).and(
    type('unknown').describe('An array of <code>EvaluationResult</code> objects.'),
  ),
  'LastUpdated?': type(TimeStampSchema).and(
    type('unknown').describe(
      'Timestamp of the last update to the <code>EvaluationResult</code> objects.',
    ),
  ),
  'IssueInfoMap?': type(IssueInfoMapSchema).and(
    type('unknown').describe(
      'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
    ),
  ),
}).describe(
  'Indicates whether the account is compliant with the specified policy. An account is considered noncompliant if it includes resources that are not protected by the policy, for WAF and Shield Advanced policies, or that are noncompliant with the policy, for security group policies.',
)

export type PolicyComplianceStatus = typeof PolicyComplianceStatusSchema.infer

export const PolicyComplianceStatusListSchema = type(PolicyComplianceStatusSchema).array()

export type PolicyComplianceStatusList = typeof PolicyComplianceStatusListSchema.infer

export const ListComplianceStatusResponseSchema = type({
  'PolicyComplianceStatusList?': type(PolicyComplianceStatusListSchema).and(
    type('unknown').describe('An array of <code>PolicyComplianceStatus</code> objects.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you have more <code>PolicyComplianceStatus</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicyComplianceStatus</code> objects, submit another <code>ListComplianceStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
    ),
  ),
})

export type ListComplianceStatusResponse = typeof ListComplianceStatusResponseSchema.infer

export const ListComplianceStatusRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the Firewall Manager policy that you want the details for.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> and you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicyComplianceStatus</code> objects. For the second and subsequent <code>ListComplianceStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicyComplianceStatus</code> objects.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>PolicyComplianceStatus</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicyComplianceStatus</code> objects.',
    ),
  ),
})

export type ListComplianceStatusRequest = typeof ListComplianceStatusRequestSchema.infer

export const DiscoveredResourceSchema = type({
  'URI?': type(IdentifierSchema).and(
    type('unknown').describe('The universal resource identifier (URI) of the discovered resource.'),
  ),
  'AccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID associated with the discovered resource.',
    ),
  ),
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the discovered resource.'),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the discovered resource.'),
  ),
}).describe(
  "A resource in the organization that's available to be associated with a Firewall Manager resource set.",
)

export type DiscoveredResource = typeof DiscoveredResourceSchema.infer

export const DiscoveredResourceListSchema = type(DiscoveredResourceSchema).array()

export type DiscoveredResourceList = typeof DiscoveredResourceListSchema.infer

export const ListDiscoveredResourcesResponseSchema = type({
  'Items?': type(DiscoveredResourceListSchema).and(
    type('unknown').describe('Details of the resources that were discovered.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
})

export type ListDiscoveredResourcesResponse = typeof ListDiscoveredResourcesResponseSchema.infer

export const AWSAccountIdListSchema = type(AWSAccountIdSchema).array()

export type AWSAccountIdList = typeof AWSAccountIdListSchema.infer

export const ListDiscoveredResourcesRequestSchema = type({
  MemberAccountIds: type(AWSAccountIdListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account IDs to discover resources in. Only one account is supported per request. The account must be a member of your organization.',
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resources to discover.'),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
})

export type ListDiscoveredResourcesRequest = typeof ListDiscoveredResourcesRequestSchema.infer

export const MemberAccountsSchema = type(AWSAccountIdSchema).array()

export type MemberAccounts = typeof MemberAccountsSchema.infer

export const ListMemberAccountsResponseSchema = type({
  'MemberAccounts?': type(MemberAccountsSchema).and(
    type('unknown').describe('An array of account IDs.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you have more member account IDs than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more IDs, submit another <code>ListMemberAccounts</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
    ),
  ),
})

export type ListMemberAccountsResponse = typeof ListMemberAccountsResponseSchema.infer

export const ListMemberAccountsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> and you have more account IDs than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of IDs. For the second and subsequent <code>ListMemberAccountsRequest</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of member account IDs.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of member account IDs that you want Firewall Manager to return for this request. If you have more IDs than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of member account IDs.',
    ),
  ),
})

export type ListMemberAccountsRequest = typeof ListMemberAccountsRequestSchema.infer

export const PolicySummarySchema = type({
  'PolicyArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified policy.'),
  ),
  'PolicyId?': type(PolicyIdSchema).and(
    type('unknown').describe('The ID of the specified policy.'),
  ),
  'PolicyName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the specified policy.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For WAF and Shield Advanced, examples include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code> and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.',
    ),
  ),
  'SecurityServiceType?': type(SecurityServiceTypeSchema).and(
    type('unknown').describe(
      'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy.',
    ),
  ),
  'RemediationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if the policy should be automatically applied to new resources.',
    ),
  ),
  'DeleteUnusedFMManagedResources?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
    ),
  ),
  'PolicyStatus?': type(CustomerPolicyStatusSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
    ),
  ),
}).describe('Details of the Firewall Manager policy. ')

export type PolicySummary = typeof PolicySummarySchema.infer

export const PolicySummaryListSchema = type(PolicySummarySchema).array()

export type PolicySummaryList = typeof PolicySummaryListSchema.infer

export const ListPoliciesResponseSchema = type({
  'PolicyList?': type(PolicySummaryListSchema).and(
    type('unknown').describe('An array of <code>PolicySummary</code> objects.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you have more <code>PolicySummary</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicySummary</code> objects, submit another <code>ListPolicies</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
    ),
  ),
})

export type ListPoliciesResponse = typeof ListPoliciesResponseSchema.infer

export const ListPoliciesRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> and you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicySummary</code> objects. For the second and subsequent <code>ListPolicies</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicySummary</code> objects.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>PolicySummary</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicySummary</code> objects.',
    ),
  ),
})

export type ListPoliciesRequest = typeof ListPoliciesRequestSchema.infer

export const ProtocolsListDataSummarySchema = type({
  'ListArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified protocols list.'),
  ),
  'ListId?': type(ListIdSchema).and(
    type('unknown').describe('The ID of the specified protocols list.'),
  ),
  'ListName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the specified protocols list.'),
  ),
  'ProtocolsList?': type(ProtocolsListSchema).and(
    type('unknown').describe('An array of protocols in the Firewall Manager protocols list.'),
  ),
}).describe('Details of the Firewall Manager protocols list.')

export type ProtocolsListDataSummary = typeof ProtocolsListDataSummarySchema.infer

export const ProtocolsListsDataSchema = type(ProtocolsListDataSummarySchema).array()

export type ProtocolsListsData = typeof ProtocolsListsDataSchema.infer

export const ListProtocolsListsResponseSchema = type({
  'ProtocolsLists?': type(ProtocolsListsDataSchema).and(
    type('unknown').describe('An array of <code>ProtocolsListDataSummary</code> objects.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
    ),
  ),
})

export type ListProtocolsListsResponse = typeof ListProtocolsListsResponseSchema.infer

export const ListProtocolsListsRequestSchema = type({
  'DefaultLists?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
    ),
  ),
  MaxResults: type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
    ),
  ),
})

export type ListProtocolsListsRequest = typeof ListProtocolsListsRequestSchema.infer

export const ResourceSchema = type({
  URI: type(IdentifierSchema).and(
    type('unknown').describe("The resource's universal resource indicator (URI)."),
  ),
  'AccountId?': type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID that the associated resource belongs to.',
    ),
  ),
}).describe('Details of a resource that is associated to an Firewall Manager resource set.')

export type Resource = typeof ResourceSchema.infer

export const ResourceListSchema = type(ResourceSchema).array()

export type ResourceList = typeof ResourceListSchema.infer

export const ListResourceSetResourcesResponseSchema = type({
  Items: type(ResourceListSchema).and(
    type('unknown').describe(
      "An array of the associated resources' uniform resource identifiers (URI).",
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
})

export type ListResourceSetResourcesResponse = typeof ListResourceSetResourcesResponseSchema.infer

export const ListResourceSetResourcesRequestSchema = type({
  Identifier: type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set, used in a request to refer to the resource set.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
})

export type ListResourceSetResourcesRequest = typeof ListResourceSetResourcesRequestSchema.infer

export const ResourceSetSummarySchema = type({
  'Id?': type(Base62IdSchema).and(
    type('unknown').describe(
      'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the resource set.'),
  ),
  'LastUpdateTime?': type(TimeStampSchema).and(
    type('unknown').describe('The last time that the resource set was changed.'),
  ),
  'ResourceSetStatus?': type(ResourceSetStatusSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
    ),
  ),
}).describe('Summarizes the resource sets used in a policy.')

export type ResourceSetSummary = typeof ResourceSetSummarySchema.infer

export const ResourceSetSummaryListSchema = type(ResourceSetSummarySchema).array()

export type ResourceSetSummaryList = typeof ResourceSetSummaryListSchema.infer

export const ListResourceSetsResponseSchema = type({
  'ResourceSets?': type(ResourceSetSummaryListSchema).and(
    type('unknown').describe('An array of <code>ResourceSetSummary</code> objects.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
})

export type ListResourceSetsResponse = typeof ListResourceSetsResponseSchema.infer

export const ListResourceSetsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
    ),
  ),
  'MaxResults?': type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListResourceSetsRequest = typeof ListResourceSetsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the resource.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const FirewallPolicyIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FirewallPolicyId = typeof FirewallPolicyIdSchema.infer

export const FirewallPolicyNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FirewallPolicyName = typeof FirewallPolicyNameSchema.infer

export const ThirdPartyFirewallFirewallPolicySchema = type({
  'FirewallPolicyId?': type(FirewallPolicyIdSchema).and(
    type('unknown').describe('The ID of the specified firewall policy.'),
  ),
  'FirewallPolicyName?': type(FirewallPolicyNameSchema).and(
    type('unknown').describe('The name of the specified firewall policy.'),
  ),
}).describe("Configures the third-party firewall's firewall policy.")

export type ThirdPartyFirewallFirewallPolicy = typeof ThirdPartyFirewallFirewallPolicySchema.infer

export const ThirdPartyFirewallFirewallPoliciesSchema = type(
  ThirdPartyFirewallFirewallPolicySchema,
).array()

export type ThirdPartyFirewallFirewallPolicies =
  typeof ThirdPartyFirewallFirewallPoliciesSchema.infer

export const ListThirdPartyFirewallFirewallPoliciesResponseSchema = type({
  'ThirdPartyFirewallFirewallPolicies?': type(ThirdPartyFirewallFirewallPoliciesSchema).and(
    type('unknown').describe(
      'A list that contains one <code>ThirdPartyFirewallFirewallPolicies</code> element for each third-party firewall policies that the specified third-party firewall vendor is associated with. Each <code>ThirdPartyFirewallFirewallPolicies</code> element contains the firewall policy name and ID.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The value that you will use for <code>NextToken</code> in the next <code>ListThirdPartyFirewallFirewallPolicies</code> request.',
    ),
  ),
})

export type ListThirdPartyFirewallFirewallPoliciesResponse =
  typeof ListThirdPartyFirewallFirewallPoliciesResponseSchema.infer

export const ListThirdPartyFirewallFirewallPoliciesRequestSchema = type({
  ThirdPartyFirewall: type(ThirdPartyFirewallSchema).and(
    type('unknown').describe('The name of the third-party firewall vendor.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      "<p>If the previous response included a <code>NextToken</code> element, the specified third-party firewall vendor is associated with more third-party firewall policies. To get more third-party firewall policies, submit another <code>ListThirdPartyFirewallFirewallPoliciesRequest</code> request.</p> <p> For the value of <code>NextToken</code>, specify the value of <code>NextToken</code> from the previous response. If the previous response didn't include a <code>NextToken</code> element, there are no more third-party firewall policies to get. </p>",
    ),
  ),
  MaxResults: type(PaginationMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of third-party firewall policies that you want Firewall Manager to return. If the specified third-party firewall vendor is associated with more than <code>MaxResults</code> firewall policies, the response includes a <code>NextToken</code> element. <code>NextToken</code> contains an encrypted token that identifies the first third-party firewall policies that Firewall Manager will return if you submit another request.',
    ),
  ),
})

export type ListThirdPartyFirewallFirewallPoliciesRequest =
  typeof ListThirdPartyFirewallFirewallPoliciesRequestSchema.infer

export const PutAdminAccountRequestSchema = type({
  AdminAccount: type(AWSAccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID to add as an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by <a>AssociateAdminAccount</a>. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>.',
    ),
  ),
  'AdminScope?': type(AdminScopeSchema).and(
    type('unknown').describe(
      'Configures the resources that the specified Firewall Manager administrator can manage. As a best practice, set the administrative scope according to the principles of least privilege. Only grant the administrator the specific resources or permissions that they need to perform the duties of their role.',
    ),
  ),
})

export type PutAdminAccountRequest = typeof PutAdminAccountRequestSchema.infer

export const PutAppsListResponseSchema = type({
  'AppsList?': type(AppsListDataSchema).and(
    type('unknown').describe('The details of the Firewall Manager applications list.'),
  ),
  'AppsListArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the applications list.'),
  ),
})

export type PutAppsListResponse = typeof PutAppsListResponseSchema.infer

export const PutAppsListRequestSchema = type({
  AppsList: type(AppsListDataSchema).and(
    type('unknown').describe(
      'The details of the Firewall Manager applications list to be created.',
    ),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the resource.'),
  ),
})

export type PutAppsListRequest = typeof PutAppsListRequestSchema.infer

export const PutNotificationChannelRequestSchema = type({
  SnsTopicArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SNS topic that collects notifications from Firewall Manager.',
    ),
  ),
  SnsRoleName: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that allows Amazon SNS to record Firewall Manager activity. ',
    ),
  ),
})

export type PutNotificationChannelRequest = typeof PutNotificationChannelRequestSchema.infer

export const PutPolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('The details of the Firewall Manager policy.'),
  ),
  'PolicyArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the policy.'),
  ),
})

export type PutPolicyResponse = typeof PutPolicyResponseSchema.infer

export const PutPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(
    type('unknown').describe('The details of the Firewall Manager policy to be created.'),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('The tags to add to the Amazon Web Services resource.'),
  ),
})

export type PutPolicyRequest = typeof PutPolicyRequestSchema.infer

export const PutProtocolsListResponseSchema = type({
  'ProtocolsList?': type(ProtocolsListDataSchema).and(
    type('unknown').describe('The details of the Firewall Manager protocols list.'),
  ),
  'ProtocolsListArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the protocols list.'),
  ),
})

export type PutProtocolsListResponse = typeof PutProtocolsListResponseSchema.infer

export const PutProtocolsListRequestSchema = type({
  ProtocolsList: type(ProtocolsListDataSchema).and(
    type('unknown').describe('The details of the Firewall Manager protocols list to be created.'),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the resource.'),
  ),
})

export type PutProtocolsListRequest = typeof PutProtocolsListRequestSchema.infer

export const PutResourceSetResponseSchema = type({
  ResourceSet: type(ResourceSetSchema).and(
    type('unknown').describe('Details about the resource set.'),
  ),
  ResourceSetArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource set.'),
  ),
})

export type PutResourceSetResponse = typeof PutResourceSetResponseSchema.infer

export const PutResourceSetRequestSchema = type({
  ResourceSet: type(ResourceSetSchema).and(
    type('unknown').describe('Details about the resource set to be created or updated.&gt;'),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe(
      'Retrieves the tags associated with the specified resource set. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
    ),
  ),
})

export type PutResourceSetRequest = typeof PutResourceSetRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
    ),
  ),
  TagList: type(TagListSchema).and(type('unknown').describe('The tags to add to the resource.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of the tags to remove from the resource. '),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const CustomerPolicyScopeIdTypeSchema = type("'ACCOUNT' | 'ORG_UNIT'")

export type CustomerPolicyScopeIdType = typeof CustomerPolicyScopeIdTypeSchema.infer

export const DependentServiceNameSchema = type(
  "'AWSCONFIG' | 'AWSWAF' | 'AWSSHIELD_ADVANCED' | 'AWSVPC'",
)

export type DependentServiceName = typeof DependentServiceNameSchema.infer

export const PreviousListVersionSchema = type('string')
  .and(/^\d{1,2}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))

export type PreviousListVersion = typeof PreviousListVersionSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSFMS20180101AssociateAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.AssociateAdminAccount'",
    })['~standard'],
  },
  json: { '~standard': AssociateAdminAccountRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.AssociateThirdPartyFirewall'",
    })['~standard'],
  },
  json: { '~standard': AssociateThirdPartyFirewallRequestSchema['~standard'] },
  response: { '~standard': AssociateThirdPartyFirewallResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101BatchAssociateResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.BatchAssociateResource'",
    })['~standard'],
  },
  json: { '~standard': BatchAssociateResourceRequestSchema['~standard'] },
  response: { '~standard': BatchAssociateResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101BatchDisassociateResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.BatchDisassociateResource'",
    })['~standard'],
  },
  json: { '~standard': BatchDisassociateResourceRequestSchema['~standard'] },
  response: { '~standard': BatchDisassociateResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101DeleteAppsListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.DeleteAppsList'",
    })['~standard'],
  },
  json: { '~standard': DeleteAppsListRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101DeleteNotificationChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.DeleteNotificationChannel'",
    })['~standard'],
  },
  json: { '~standard': DeleteNotificationChannelRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101DeletePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.DeletePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeletePolicyRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101DeleteProtocolsListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.DeleteProtocolsList'",
    })['~standard'],
  },
  json: { '~standard': DeleteProtocolsListRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101DeleteResourceSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.DeleteResourceSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourceSetRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101DisassociateAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.DisassociateAdminAccount'",
    })['~standard'],
  },
  json: { '~standard': DisassociateAdminAccountRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.DisassociateThirdPartyFirewall'",
    })['~standard'],
  },
  json: { '~standard': DisassociateThirdPartyFirewallRequestSchema['~standard'] },
  response: { '~standard': DisassociateThirdPartyFirewallResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetAdminAccount'",
    })['~standard'],
  },
  json: { '~standard': GetAdminAccountRequestSchema['~standard'] },
  response: { '~standard': GetAdminAccountResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetAdminScopeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetAdminScope'",
    })['~standard'],
  },
  json: { '~standard': GetAdminScopeRequestSchema['~standard'] },
  response: { '~standard': GetAdminScopeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetAppsListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetAppsList'",
    })['~standard'],
  },
  json: { '~standard': GetAppsListRequestSchema['~standard'] },
  response: { '~standard': GetAppsListResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetComplianceDetailHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetComplianceDetail'",
    })['~standard'],
  },
  json: { '~standard': GetComplianceDetailRequestSchema['~standard'] },
  response: { '~standard': GetComplianceDetailResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetNotificationChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetNotificationChannel'",
    })['~standard'],
  },
  json: { '~standard': GetNotificationChannelRequestSchema['~standard'] },
  response: { '~standard': GetNotificationChannelResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetPolicyRequestSchema['~standard'] },
  response: { '~standard': GetPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetProtectionStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetProtectionStatus'",
    })['~standard'],
  },
  json: { '~standard': GetProtectionStatusRequestSchema['~standard'] },
  response: { '~standard': GetProtectionStatusResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetProtocolsListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetProtocolsList'",
    })['~standard'],
  },
  json: { '~standard': GetProtocolsListRequestSchema['~standard'] },
  response: { '~standard': GetProtocolsListResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetResourceSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetResourceSet'",
    })['~standard'],
  },
  json: { '~standard': GetResourceSetRequestSchema['~standard'] },
  response: { '~standard': GetResourceSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'",
      })['~standard'],
    },
    json: { '~standard': GetThirdPartyFirewallAssociationStatusRequestSchema['~standard'] },
    response: { '~standard': GetThirdPartyFirewallAssociationStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSFMS20180101GetViolationDetailsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.GetViolationDetails'",
    })['~standard'],
  },
  json: { '~standard': GetViolationDetailsRequestSchema['~standard'] },
  response: { '~standard': GetViolationDetailsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListAdminAccountsForOrganization'",
    })['~standard'],
  },
  json: { '~standard': ListAdminAccountsForOrganizationRequestSchema['~standard'] },
  response: { '~standard': ListAdminAccountsForOrganizationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListAdminsManagingAccountHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListAdminsManagingAccount'",
    })['~standard'],
  },
  json: { '~standard': ListAdminsManagingAccountRequestSchema['~standard'] },
  response: { '~standard': ListAdminsManagingAccountResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListAppsListsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListAppsLists'",
    })['~standard'],
  },
  json: { '~standard': ListAppsListsRequestSchema['~standard'] },
  response: { '~standard': ListAppsListsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListComplianceStatusHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListComplianceStatus'",
    })['~standard'],
  },
  json: { '~standard': ListComplianceStatusRequestSchema['~standard'] },
  response: { '~standard': ListComplianceStatusResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListDiscoveredResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListDiscoveredResources'",
    })['~standard'],
  },
  json: { '~standard': ListDiscoveredResourcesRequestSchema['~standard'] },
  response: { '~standard': ListDiscoveredResourcesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListMemberAccountsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListMemberAccounts'",
    })['~standard'],
  },
  json: { '~standard': ListMemberAccountsRequestSchema['~standard'] },
  response: { '~standard': ListMemberAccountsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListPoliciesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListPolicies'",
    })['~standard'],
  },
  json: { '~standard': ListPoliciesRequestSchema['~standard'] },
  response: { '~standard': ListPoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListProtocolsListsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListProtocolsLists'",
    })['~standard'],
  },
  json: { '~standard': ListProtocolsListsRequestSchema['~standard'] },
  response: { '~standard': ListProtocolsListsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListResourceSetResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListResourceSetResources'",
    })['~standard'],
  },
  json: { '~standard': ListResourceSetResourcesRequestSchema['~standard'] },
  response: { '~standard': ListResourceSetResourcesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListResourceSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListResourceSets'",
    })['~standard'],
  },
  json: { '~standard': ListResourceSetsRequestSchema['~standard'] },
  response: { '~standard': ListResourceSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies'",
      })['~standard'],
    },
    json: { '~standard': ListThirdPartyFirewallFirewallPoliciesRequestSchema['~standard'] },
    response: { '~standard': ListThirdPartyFirewallFirewallPoliciesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSFMS20180101PutAdminAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.PutAdminAccount'",
    })['~standard'],
  },
  json: { '~standard': PutAdminAccountRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101PutAppsListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.PutAppsList'",
    })['~standard'],
  },
  json: { '~standard': PutAppsListRequestSchema['~standard'] },
  response: { '~standard': PutAppsListResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101PutNotificationChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.PutNotificationChannel'",
    })['~standard'],
  },
  json: { '~standard': PutNotificationChannelRequestSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101PutPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.PutPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutPolicyRequestSchema['~standard'] },
  response: { '~standard': PutPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101PutProtocolsListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.PutProtocolsList'",
    })['~standard'],
  },
  json: { '~standard': PutProtocolsListRequestSchema['~standard'] },
  response: { '~standard': PutProtocolsListResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101PutResourceSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.PutResourceSet'",
    })['~standard'],
  },
  json: { '~standard': PutResourceSetRequestSchema['~standard'] },
  response: { '~standard': PutResourceSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSFMS20180101UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSFMS_20180101.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
