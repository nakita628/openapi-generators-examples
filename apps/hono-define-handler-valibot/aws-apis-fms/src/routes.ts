import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AWSAccountIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type AWSAccountId = v.InferOutput<typeof AWSAccountIdSchema>

export const AssociateAdminAccountRequestSchema = v.object({
  AdminAccount: v.intersect([
    AWSAccountIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account ID to associate with Firewall Manager as the Firewall Manager default administrator account. This account must be a member account of the organization in Organizations whose resources you want to protect. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>. ',
      ),
    ),
  ]),
})

export type AssociateAdminAccountRequest = v.InferOutput<typeof AssociateAdminAccountRequestSchema>

export const InvalidOperationExceptionSchema = v.any()

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ThirdPartyFirewallAssociationStatusSchema = v.picklist([
  'ONBOARDING',
  'ONBOARD_COMPLETE',
  'OFFBOARDING',
  'OFFBOARD_COMPLETE',
  'NOT_EXIST',
])

export type ThirdPartyFirewallAssociationStatus = v.InferOutput<
  typeof ThirdPartyFirewallAssociationStatusSchema
>

export const AssociateThirdPartyFirewallResponseSchema = v.partial(
  v.object({
    ThirdPartyFirewallStatus: v.intersect([
      ThirdPartyFirewallAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The current status for setting a Firewall Manager policy administrator's account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type AssociateThirdPartyFirewallResponse = v.InferOutput<
  typeof AssociateThirdPartyFirewallResponseSchema
>

export const ThirdPartyFirewallSchema = v.picklist([
  'PALO_ALTO_NETWORKS_CLOUD_NGFW',
  'FORTIGATE_CLOUD_NATIVE_FIREWALL',
])

export type ThirdPartyFirewall = v.InferOutput<typeof ThirdPartyFirewallSchema>

export const AssociateThirdPartyFirewallRequestSchema = v.object({
  ThirdPartyFirewall: v.intersect([
    ThirdPartyFirewallSchema,
    v.pipe(v.any(), v.description('The name of the third-party firewall vendor.')),
  ]),
})

export type AssociateThirdPartyFirewallRequest = v.InferOutput<
  typeof AssociateThirdPartyFirewallRequestSchema
>

export const IdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const FailedItemReasonSchema = v.picklist([
  'NOT_VALID_ARN',
  'NOT_VALID_PARTITION',
  'NOT_VALID_REGION',
  'NOT_VALID_SERVICE',
  'NOT_VALID_RESOURCE_TYPE',
  'NOT_VALID_ACCOUNT_ID',
])

export type FailedItemReason = v.InferOutput<typeof FailedItemReasonSchema>

export const FailedItemSchema = v.pipe(
  v.partial(
    v.object({
      URI: v.intersect([
        IdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The univeral resource indicator (URI) of the resource that failed.'),
        ),
      ]),
      Reason: v.intersect([
        FailedItemReasonSchema,
        v.pipe(
          v.any(),
          v.description("The reason the resource's association could not be updated."),
        ),
      ]),
    }),
  ),
  v.description(
    "Details of a resource that failed when trying to update it's association to a resource set.",
  ),
)

export type FailedItem = v.InferOutput<typeof FailedItemSchema>

export const FailedItemListSchema = v.array(FailedItemSchema)

export type FailedItemList = v.InferOutput<typeof FailedItemListSchema>

export const BatchAssociateResourceResponseSchema = v.object({
  ResourceSetIdentifier: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the resource set, used in a request to refer to the resource set.',
      ),
    ),
  ]),
  FailedItems: v.intersect([
    FailedItemListSchema,
    v.pipe(v.any(), v.description('The resources that failed to associate to the resource set.')),
  ]),
})

export type BatchAssociateResourceResponse = v.InferOutput<
  typeof BatchAssociateResourceResponseSchema
>

export const IdentifierListSchema = v.array(IdentifierSchema)

export type IdentifierList = v.InferOutput<typeof IdentifierListSchema>

export const BatchAssociateResourceRequestSchema = v.object({
  ResourceSetIdentifier: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the resource set, used in a request to refer to the resource set.',
      ),
    ),
  ]),
  Items: v.intersect([
    IdentifierListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The uniform resource identifiers (URIs) of resources that should be associated to the resource set. The URIs must be Amazon Resource Names (ARNs).',
      ),
    ),
  ]),
})

export type BatchAssociateResourceRequest = v.InferOutput<
  typeof BatchAssociateResourceRequestSchema
>

export const BatchDisassociateResourceResponseSchema = v.object({
  ResourceSetIdentifier: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the resource set, used in a request to refer to the resource set.',
      ),
    ),
  ]),
  FailedItems: v.intersect([
    FailedItemListSchema,
    v.pipe(
      v.any(),
      v.description('The resources that failed to disassociate from the resource set.'),
    ),
  ]),
})

export type BatchDisassociateResourceResponse = v.InferOutput<
  typeof BatchDisassociateResourceResponseSchema
>

export const BatchDisassociateResourceRequestSchema = v.object({
  ResourceSetIdentifier: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the resource set, used in a request to refer to the resource set.',
      ),
    ),
  ]),
  Items: v.intersect([
    IdentifierListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The uniform resource identifiers (URI) of resources that should be disassociated from the resource set. The URIs must be Amazon Resource Names (ARNs).',
      ),
    ),
  ]),
})

export type BatchDisassociateResourceRequest = v.InferOutput<
  typeof BatchDisassociateResourceRequestSchema
>

export const ListIdSchema = v.pipe(v.string(), v.regex(/^[a-z0-9A-Z-]{36}$/), v.codePoints(36))

export type ListId = v.InferOutput<typeof ListIdSchema>

export const DeleteAppsListRequestSchema = v.object({
  ListId: v.intersect([
    ListIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the applications list that you want to delete. You can retrieve this ID from <code>PutAppsList</code>, <code>ListAppsLists</code>, and <code>GetAppsList</code>.',
      ),
    ),
  ]),
})

export type DeleteAppsListRequest = v.InferOutput<typeof DeleteAppsListRequestSchema>

export const DeleteNotificationChannelRequestSchema = v.partial(v.object({}))

export type DeleteNotificationChannelRequest = v.InferOutput<
  typeof DeleteNotificationChannelRequestSchema
>

export const PolicyIdSchema = v.pipe(v.string(), v.regex(/^[a-z0-9A-Z-]{36}$/), v.codePoints(36))

export type PolicyId = v.InferOutput<typeof PolicyIdSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DeletePolicyRequestSchema = v.object({
  PolicyId: v.intersect([
    PolicyIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the policy that you want to delete. You can retrieve this ID from <code>PutPolicy</code> and <code>ListPolicies</code>.',
      ),
    ),
  ]),
  DeleteAllPolicyResources: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>If <code>True</code>, the request performs cleanup according to the policy type. </p> <p>For WAF and Shield Advanced policies, the cleanup does the following:</p> <ul> <li> <p>Deletes rule groups created by Firewall Manager</p> </li> <li> <p>Removes web ACLs from in-scope resources</p> </li> <li> <p>Deletes web ACLs that contain no rules or rule groups</p> </li> </ul> <p>For security group policies, the cleanup does the following for each security group in the policy:</p> <ul> <li> <p>Disassociates the security group from in-scope resources </p> </li> <li> <p>Deletes the security group if it was created through Firewall Manager and if it's no longer associated with any resources through another policy</p> </li> </ul> <p>After the cleanup, in-scope resources are no longer protected by web ACLs in this policy. Protection of out-of-scope resources remains unchanged. Scope is determined by tags that you create and accounts that you associate with the policy. When creating the policy, if you specify that only resources in specific accounts or with specific tags are in scope of the policy, those accounts and resources are handled by the policy. All others are out of scope. If you don't specify tags or accounts, all resources are in scope. </p>",
        ),
      ),
    ]),
  ),
})

export type DeletePolicyRequest = v.InferOutput<typeof DeletePolicyRequestSchema>

export const DeleteProtocolsListRequestSchema = v.object({
  ListId: v.intersect([
    ListIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the protocols list that you want to delete. You can retrieve this ID from <code>PutProtocolsList</code>, <code>ListProtocolsLists</code>, and <code>GetProtocolsLost</code>.',
      ),
    ),
  ]),
})

export type DeleteProtocolsListRequest = v.InferOutput<typeof DeleteProtocolsListRequestSchema>

export const Base62IdSchema = v.pipe(v.string(), v.regex(/^[a-z0-9A-Z]{22}$/), v.codePoints(22))

export type Base62Id = v.InferOutput<typeof Base62IdSchema>

export const DeleteResourceSetRequestSchema = v.object({
  Identifier: v.intersect([
    Base62IdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the resource set, used in a request to refer to the resource set.',
      ),
    ),
  ]),
})

export type DeleteResourceSetRequest = v.InferOutput<typeof DeleteResourceSetRequestSchema>

export const DisassociateAdminAccountRequestSchema = v.partial(v.object({}))

export type DisassociateAdminAccountRequest = v.InferOutput<
  typeof DisassociateAdminAccountRequestSchema
>

export const DisassociateThirdPartyFirewallResponseSchema = v.partial(
  v.object({
    ThirdPartyFirewallStatus: v.intersect([
      ThirdPartyFirewallAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current status for the disassociation of a Firewall Manager administrators account with a third-party firewall.',
        ),
      ),
    ]),
  }),
)

export type DisassociateThirdPartyFirewallResponse = v.InferOutput<
  typeof DisassociateThirdPartyFirewallResponseSchema
>

export const DisassociateThirdPartyFirewallRequestSchema = v.object({
  ThirdPartyFirewall: v.intersect([
    ThirdPartyFirewallSchema,
    v.pipe(v.any(), v.description('The name of the third-party firewall vendor.')),
  ]),
})

export type DisassociateThirdPartyFirewallRequest = v.InferOutput<
  typeof DisassociateThirdPartyFirewallRequestSchema
>

export const AccountRoleStatusSchema = v.picklist([
  'READY',
  'CREATING',
  'PENDING_DELETION',
  'DELETING',
  'DELETED',
])

export type AccountRoleStatus = v.InferOutput<typeof AccountRoleStatusSchema>

export const GetAdminAccountResponseSchema = v.partial(
  v.object({
    AdminAccount: v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The account that is set as the Firewall Manager default administrator.'),
      ),
    ]),
    RoleStatus: v.intersect([
      AccountRoleStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the account that you set as the Firewall Manager default administrator.',
        ),
      ),
    ]),
  }),
)

export type GetAdminAccountResponse = v.InferOutput<typeof GetAdminAccountResponseSchema>

export const GetAdminAccountRequestSchema = v.partial(v.object({}))

export type GetAdminAccountRequest = v.InferOutput<typeof GetAdminAccountRequestSchema>

export const AccountIdListSchema = v.array(AWSAccountIdSchema)

export type AccountIdList = v.InferOutput<typeof AccountIdListSchema>

export const AccountScopeSchema = v.pipe(
  v.partial(
    v.object({
      Accounts: v.intersect([
        AccountIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of accounts within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>ExcludeSpecifiedAccounts</code>. If <code>ExcludeSpecifiedAccounts</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all members of the organization except for the accounts in this list. If <code>ExcludeSpecifiedAccounts</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the accounts in this list.',
          ),
        ),
      ]),
      AllAccountsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that indicates if the administrator can apply policies to all accounts within an organization. If true, the administrator can apply policies to all accounts within the organization. You can either enable management of all accounts through this operation, or you can specify a list of accounts to manage in <code>AccountScope$Accounts</code>. You cannot specify both.',
          ),
        ),
      ]),
      ExcludeSpecifiedAccounts: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A boolean value that excludes the accounts in <code>AccountScope$Accounts</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all members of the organization except for the accounts listed in <code>AccountScope$Accounts</code>. You can either specify a list of accounts to exclude by <code>AccountScope$Accounts</code>, or you can enable management of all accounts by <code>AccountScope$AllAccountsEnabled</code>. You cannot specify both.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Configures the accounts within the administrator's Organizations organization that the specified Firewall Manager administrator can apply policies to.",
  ),
)

export type AccountScope = v.InferOutput<typeof AccountScopeSchema>

export const OrganizationalUnitIdSchema = v.pipe(
  v.string(),
  v.regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/),
  v.minCodePoints(16),
  v.maxCodePoints(68),
)

export type OrganizationalUnitId = v.InferOutput<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitIdListSchema = v.array(OrganizationalUnitIdSchema)

export type OrganizationalUnitIdList = v.InferOutput<typeof OrganizationalUnitIdListSchema>

export const OrganizationalUnitScopeSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationalUnits: v.intersect([
        OrganizationalUnitIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of OUs within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code>. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs in this list. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the OUs in this list.',
          ),
        ),
      ]),
      AllOrganizationalUnitsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that indicates if the administrator can apply policies to all OUs within an organization. If true, the administrator can manage all OUs within the organization. You can either enable management of all OUs through this operation, or you can specify OUs to manage in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You cannot specify both.',
          ),
        ),
      ]),
      ExcludeSpecifiedOrganizationalUnits: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A boolean value that excludes the OUs in <code>OrganizationalUnitScope$OrganizationalUnits</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs listed in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You can either specify a list of OUs to exclude by <code>OrganizationalUnitScope$OrganizationalUnits</code>, or you can enable management of all OUs by <code>OrganizationalUnitScope$AllOrganizationalUnitsEnabled</code>. You cannot specify both.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Defines the Organizations organizational units (OUs) that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
  ),
)

export type OrganizationalUnitScope = v.InferOutput<typeof OrganizationalUnitScopeSchema>

export const AWSRegionSchema = v.pipe(
  v.string(),
  v.regex(/^(af|ap|ca|eu|il|me|mx|sa|us|cn|us-gov)-\w+-\d+$/),
  v.minCodePoints(6),
  v.maxCodePoints(32),
)

export type AWSRegion = v.InferOutput<typeof AWSRegionSchema>

export const AWSRegionListSchema = v.pipe(v.array(AWSRegionSchema), v.minLength(0), v.maxLength(64))

export type AWSRegionList = v.InferOutput<typeof AWSRegionListSchema>

export const RegionScopeSchema = v.pipe(
  v.partial(
    v.object({
      Regions: v.intersect([
        AWSRegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
          ),
        ),
      ]),
      AllRegionsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Allows the specified Firewall Manager administrator to manage all Amazon Web Services Regions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can manage.',
  ),
)

export type RegionScope = v.InferOutput<typeof RegionScopeSchema>

export const SecurityServiceTypeSchema = v.picklist([
  'WAF',
  'WAFV2',
  'SHIELD_ADVANCED',
  'SECURITY_GROUPS_COMMON',
  'SECURITY_GROUPS_CONTENT_AUDIT',
  'SECURITY_GROUPS_USAGE_AUDIT',
  'NETWORK_FIREWALL',
  'DNS_FIREWALL',
  'THIRD_PARTY_FIREWALL',
  'IMPORT_NETWORK_FIREWALL',
])

export type SecurityServiceType = v.InferOutput<typeof SecurityServiceTypeSchema>

export const SecurityServiceTypeListSchema = v.pipe(
  v.array(SecurityServiceTypeSchema),
  v.minLength(0),
  v.maxLength(32),
)

export type SecurityServiceTypeList = v.InferOutput<typeof SecurityServiceTypeListSchema>

export const PolicyTypeScopeSchema = v.pipe(
  v.partial(
    v.object({
      PolicyTypes: v.intersect([
        SecurityServiceTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of policy types that the specified Firewall Manager administrator can manage.',
          ),
        ),
      ]),
      AllPolicyTypesEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Allows the specified Firewall Manager administrator to manage all Firewall Manager policy types, except for third-party policy types. Third-party policy types can only be managed by the Firewall Manager default administrator.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Defines the policy types that the specified Firewall Manager administrator can manage.',
  ),
)

export type PolicyTypeScope = v.InferOutput<typeof PolicyTypeScopeSchema>

export const AdminScopeSchema = v.pipe(
  v.partial(
    v.object({
      AccountScope: v.intersect([
        AccountScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the accounts that the specified Firewall Manager administrator can apply policies to.',
          ),
        ),
      ]),
      OrganizationalUnitScope: v.intersect([
        OrganizationalUnitScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the Organizations organizational units that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
          ),
        ),
      ]),
      RegionScope: v.intersect([
        RegionScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
          ),
        ),
      ]),
      PolicyTypeScope: v.intersect([
        PolicyTypeScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the Firewall Manager policy types that the specified Firewall Manager administrator can create and manage.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Defines the resources that the Firewall Manager administrator can manage. For more information about administrative scope, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
  ),
)

export type AdminScope = v.InferOutput<typeof AdminScopeSchema>

export const OrganizationStatusSchema = v.picklist([
  'ONBOARDING',
  'ONBOARDING_COMPLETE',
  'OFFBOARDING',
  'OFFBOARDING_COMPLETE',
])

export type OrganizationStatus = v.InferOutput<typeof OrganizationStatusSchema>

export const GetAdminScopeResponseSchema = v.partial(
  v.object({
    AdminScope: v.intersect([
      AdminScopeSchema,
      v.pipe(
        v.any(),
        v.description('Contains details about the administrative scope of the requested account.'),
      ),
    ]),
    Status: v.intersect([
      OrganizationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type GetAdminScopeResponse = v.InferOutput<typeof GetAdminScopeResponseSchema>

export const GetAdminScopeRequestSchema = v.object({
  AdminAccount: v.intersect([
    AWSAccountIdSchema,
    v.pipe(
      v.any(),
      v.description('The administator account that you want to get the details for.'),
    ),
  ]),
})

export type GetAdminScopeRequest = v.InferOutput<typeof GetAdminScopeRequestSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const UpdateTokenSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type UpdateToken = v.InferOutput<typeof UpdateTokenSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const ProtocolSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(20),
)

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const IPPortNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type IPPortNumber = v.InferOutput<typeof IPPortNumberSchema>

export const AppSchema = v.pipe(
  v.object({
    AppName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description("The application's name.")),
    ]),
    Protocol: v.intersect([
      ProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IP protocol name or number. The name can be one of <code>tcp</code>, <code>udp</code>, or <code>icmp</code>. For information on possible numbers, see <a href="https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>.',
        ),
      ),
    ]),
    Port: v.intersect([
      IPPortNumberSchema,
      v.pipe(v.any(), v.description("The application's port number, for example <code>80</code>.")),
    ]),
  }),
  v.description('An individual Firewall Manager application.'),
)

export type App = v.InferOutput<typeof AppSchema>

export const AppsListSchema = v.array(AppSchema)

export type AppsList = v.InferOutput<typeof AppsListSchema>

export const PreviousAppsListSchema = v.record(v.string(), AppsListSchema)

export type PreviousAppsList = v.InferOutput<typeof PreviousAppsListSchema>

export const AppsListDataSchema = v.pipe(
  v.object({
    ListId: v.optional(
      v.intersect([
        ListIdSchema,
        v.pipe(v.any(), v.description('The ID of the Firewall Manager applications list.')),
      ]),
    ),
    ListName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the Firewall Manager applications list.')),
    ]),
    ListUpdateToken: v.optional(
      v.intersect([
        UpdateTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
          ),
        ),
      ]),
    ),
    CreateTime: v.optional(
      v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the Firewall Manager applications list was created.'),
        ),
      ]),
    ),
    LastUpdateTime: v.optional(
      v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the Firewall Manager applications list was last updated.'),
        ),
      ]),
    ),
    AppsList: v.intersect([
      AppsListSchema,
      v.pipe(
        v.any(),
        v.description('An array of applications in the Firewall Manager applications list.'),
      ),
    ]),
    PreviousAppsList: v.optional(
      v.intersect([
        PreviousAppsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of previous version numbers to their corresponding <code>App</code> object arrays.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An Firewall Manager applications list.'),
)

export type AppsListData = v.InferOutput<typeof AppsListDataSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const GetAppsListResponseSchema = v.partial(
  v.object({
    AppsList: v.intersect([
      AppsListDataSchema,
      v.pipe(
        v.any(),
        v.description('Information about the specified Firewall Manager applications list.'),
      ),
    ]),
    AppsListArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the applications list.')),
    ]),
  }),
)

export type GetAppsListResponse = v.InferOutput<typeof GetAppsListResponseSchema>

export const GetAppsListRequestSchema = v.object({
  ListId: v.intersect([
    ListIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Firewall Manager applications list that you want the details for.',
      ),
    ),
  ]),
  DefaultList: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
        ),
      ),
    ]),
  ),
})

export type GetAppsListRequest = v.InferOutput<typeof GetAppsListRequestSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ViolationReasonSchema = v.picklist([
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
])

export type ViolationReason = v.InferOutput<typeof ViolationReasonSchema>

export const ResourceTypeSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const LengthBoundedStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type LengthBoundedString = v.InferOutput<typeof LengthBoundedStringSchema>

export const ComplianceViolatorMetadataSchema = v.record(v.string(), LengthBoundedStringSchema)

export type ComplianceViolatorMetadata = v.InferOutput<typeof ComplianceViolatorMetadataSchema>

export const ComplianceViolatorSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The resource ID.')),
      ]),
      ViolationReason: v.intersect([
        ViolationReasonSchema,
        v.pipe(
          v.any(),
          v.description('The reason that the resource is not protected by the policy.'),
        ),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For example: <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::CloudFront::Distribution</code>, or <code>AWS::NetworkFirewall::FirewallPolicy</code>.',
          ),
        ),
      ]),
      Metadata: v.intersect([
        ComplianceViolatorMetadataSchema,
        v.pipe(
          v.any(),
          v.description("Metadata about the resource that doesn't comply with the policy scope."),
        ),
      ]),
    }),
  ),
  v.description('Details of the resource that is not protected by the policy.'),
)

export type ComplianceViolator = v.InferOutput<typeof ComplianceViolatorSchema>

export const ComplianceViolatorsSchema = v.array(ComplianceViolatorSchema)

export type ComplianceViolators = v.InferOutput<typeof ComplianceViolatorsSchema>

export const DetailedInfoSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=,+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type DetailedInfo = v.InferOutput<typeof DetailedInfoSchema>

export const IssueInfoMapSchema = v.record(v.string(), DetailedInfoSchema)

export type IssueInfoMap = v.InferOutput<typeof IssueInfoMapSchema>

export const PolicyComplianceDetailSchema = v.pipe(
  v.partial(
    v.object({
      PolicyOwner: v.intersect([
        AWSAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account that created the Firewall Manager policy.',
          ),
        ),
      ]),
      PolicyId: v.intersect([
        PolicyIdSchema,
        v.pipe(v.any(), v.description('The ID of the Firewall Manager policy.')),
      ]),
      MemberAccount: v.intersect([
        AWSAccountIdSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
      ]),
      Violators: v.intersect([
        ComplianceViolatorsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of resources that aren't protected by the WAF or Shield Advanced policy or that aren't in compliance with the security group policy.",
          ),
        ),
      ]),
      EvaluationLimitExceeded: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if over 100 resources are noncompliant with the Firewall Manager policy.',
          ),
        ),
      ]),
      ExpiredAt: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp that indicates when the returned information should be considered out of date.',
          ),
        ),
      ]),
      IssueInfoMap: v.intersect([
        IssueInfoMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the noncompliant resources in a member account for a specific Firewall Manager policy. A maximum of 100 entries are displayed. If more than 100 resources are noncompliant, <code>EvaluationLimitExceeded</code> is set to <code>True</code>.',
  ),
)

export type PolicyComplianceDetail = v.InferOutput<typeof PolicyComplianceDetailSchema>

export const GetComplianceDetailResponseSchema = v.partial(
  v.object({
    PolicyComplianceDetail: v.intersect([
      PolicyComplianceDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the resources and the policy that you specified in the <code>GetComplianceDetail</code> request.',
        ),
      ),
    ]),
  }),
)

export type GetComplianceDetailResponse = v.InferOutput<typeof GetComplianceDetailResponseSchema>

export const GetComplianceDetailRequestSchema = v.object({
  PolicyId: v.intersect([
    PolicyIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the policy that you want to get the details for. <code>PolicyId</code> is returned by <code>PutPolicy</code> and by <code>ListPolicies</code>.',
      ),
    ),
  ]),
  MemberAccount: v.intersect([
    AWSAccountIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account that owns the resources that you want to get the details for.',
      ),
    ),
  ]),
})

export type GetComplianceDetailRequest = v.InferOutput<typeof GetComplianceDetailRequestSchema>

export const GetNotificationChannelResponseSchema = v.partial(
  v.object({
    SnsTopicArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The SNS topic that records Firewall Manager activity. ')),
    ]),
    SnsRoleName: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description('The IAM role that is used by Firewall Manager to record activity to SNS.'),
      ),
    ]),
  }),
)

export type GetNotificationChannelResponse = v.InferOutput<
  typeof GetNotificationChannelResponseSchema
>

export const GetNotificationChannelRequestSchema = v.partial(v.object({}))

export type GetNotificationChannelRequest = v.InferOutput<
  typeof GetNotificationChannelRequestSchema
>

export const PolicyUpdateTokenSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type PolicyUpdateToken = v.InferOutput<typeof PolicyUpdateTokenSchema>

export const ManagedServiceDataSchema = v.pipe(
  v.string(),
  v.regex(/^((?!\\[nr]).)+/),
  v.minCodePoints(1),
  v.maxCodePoints(10000),
)

export type ManagedServiceData = v.InferOutput<typeof ManagedServiceDataSchema>

export const FirewallDeploymentModelSchema = v.picklist(['CENTRALIZED', 'DISTRIBUTED'])

export type FirewallDeploymentModel = v.InferOutput<typeof FirewallDeploymentModelSchema>

export const NetworkFirewallPolicySchema = v.pipe(
  v.partial(
    v.object({
      FirewallDeploymentModel: v.intersect([
        FirewallDeploymentModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the deployment model to use for the firewall policy. To use a distributed model, set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configures the firewall policy deployment model of Network Firewall. For information about Network Firewall deployment models, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/architectures.html">Network Firewall example architectures with routing</a> in the <i>Network Firewall Developer Guide</i>.',
  ),
)

export type NetworkFirewallPolicy = v.InferOutput<typeof NetworkFirewallPolicySchema>

export const ThirdPartyFirewallPolicySchema = v.pipe(
  v.partial(
    v.object({
      FirewallDeploymentModel: v.intersect([
        FirewallDeploymentModelSchema,
        v.pipe(
          v.any(),
          v.description('Defines the deployment model to use for the third-party firewall policy.'),
        ),
      ]),
    }),
  ),
  v.description('Configures the deployment model for the third-party firewall.'),
)

export type ThirdPartyFirewallPolicy = v.InferOutput<typeof ThirdPartyFirewallPolicySchema>

export const PolicyOptionSchema = v.pipe(
  v.partial(
    v.object({
      NetworkFirewallPolicy: v.intersect([
        NetworkFirewallPolicySchema,
        v.pipe(
          v.any(),
          v.description('Defines the deployment model to use for the firewall policy.'),
        ),
      ]),
      ThirdPartyFirewallPolicy: v.intersect([
        ThirdPartyFirewallPolicySchema,
        v.pipe(
          v.any(),
          v.description('Defines the policy options for a third-party firewall policy.'),
        ),
      ]),
    }),
  ),
  v.description(
    "Contains the Network Firewall firewall policy options to configure the policy's deployment model and third-party firewall policy settings.",
  ),
)

export type PolicyOption = v.InferOutput<typeof PolicyOptionSchema>

export const SecurityServicePolicyDataSchema = v.pipe(
  v.object({
    Type: v.intersect([
      SecurityServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy. For security group policies, Firewall Manager supports one security group for each common policy and for each content audit policy. This is an adjustable limit that you can increase by contacting Amazon Web Services Support.',
        ),
      ),
    ]),
    ManagedServiceData: v.optional(
      v.intersect([
        ManagedServiceDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Details about the service that are specific to the service type, in JSON format. </p> <ul> <li> <p>Example: <code>DNS_FIREWALL</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>IMPORT_NETWORK_FIREWALL</code> <code>"{\\"type\\":\\"IMPORT_NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:000000000000:stateless-rulegroup\\/rg1\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:drop\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:pass\\"],\\"networkFirewallStatelessCustomActions\\":[],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:aws-managed:stateful-rulegroup\\/ThreatSignaturesEmergingEventsStrictOrder\\",\\"priority\\":8}],\\"networkFirewallStatefulEngineOptions\\":{\\"ruleOrder\\":\\"STRICT_ORDER\\"},\\"networkFirewallStatefulDefaultActions\\":[\\"aws:drop_strict\\"]}}"</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Centralized deployment model</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}},\\"firewallDeploymentModel\\":{\\"centralizedFirewallDeploymentModel\\":{\\"centralizedFirewallOrchestrationConfig\\":{\\"inspectionVpcIds\\":[{\\"resourceId\\":\\"vpc-1234\\",\\"accountId\\":\\"123456789011\\"}],\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneId\\":null,\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"allowedIPV4CidrList\\":[]}}}}"</code> </p> <p> To use the centralized deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>CENTRALIZED</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"OFF\\"},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p> With automatic Availbility Zone configuration, Firewall Manager chooses which Availability Zones to create the endpoints in. To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration and route management</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"]},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\": \\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\", \\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{ \\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[ \\"10.0.0.0/28\\"]}]} },\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"OFF\\",\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p> With custom Availability Zone configuration, you define which specific Availability Zones to create endpoints in by configuring <code>firewallCreationConfig</code>. To configure the Availability Zones in <code>firewallCreationConfig</code>, specify either the <code>availabilityZoneName</code> or <code>availabilityZoneId</code> parameter, not both parameters. </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration and route management</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"],\\"routeManagementConfig\\":{\\"allowCrossAZTrafficIfNoEndpoint\\":true}},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>THIRD_PARTY_FIREWALL</code> </p> <p> <code>"{ "type":"THIRD_PARTY_FIREWALL", "thirdPartyFirewall":"PALO_ALTO_NETWORKS_CLOUD_NGFW", "thirdPartyFirewallConfig":{ "thirdPartyFirewallPolicyList":["global-1"] }, "firewallDeploymentModel":{ "distributedFirewallDeploymentModel":{ "distributedFirewallOrchestrationConfig":{ "firewallCreationConfig":{ "endpointLocation":{ "availabilityZoneConfigList":[ { "availabilityZoneName":"${AvailabilityZone}" } ] } }, "allowedIPV4CidrList":[ ] } } } }"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> - Security group tag distribution </p> <p> <code>""{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"revertManualSecurityGroupChanges\\":true,\\"exclusiveResourceSecurityGroupManagement\\":false,\\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":false,\\"enableTagDistribution\\":true}""</code> </p> <p> Firewall Manager automatically distributes tags from the primary group to the security groups created by this policy. To use security group tag distribution, you must also set <code>revertManualSecurityGroupChanges</code> to <code>true</code>, otherwise Firewall Manager won\'t be able to create the policy. When you enable <code>revertManualSecurityGroupChanges</code>, Firewall Manager identifies and reports when the security groups created by this policy become non-compliant. </p> <p> Firewall Manager won\'t distrubute system tags added by Amazon Web Services services into the replica security groups. System tags begin with the <code>aws:</code> prefix. </p> </li> <li> <p>Example: Shared VPCs. Apply the preceding policy to resources in shared VPCs as well as to those in VPCs that the account owns </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":true,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_CONTENT_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_CONTENT_AUDIT\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"securityGroupAction\\":{\\"type\\":\\"ALLOW\\"}}"</code> </p> <p>The security group action for content audit can be <code>ALLOW</code> or <code>DENY</code>. For <code>ALLOW</code>, all in-scope security group rules must be within the allowed range of the policy\'s security group rules. For <code>DENY</code>, all in-scope security group rules must not contain a value or a range that matches a rule value or range in the policy security group.</p> </li> <li> <p>Example: <code>SECURITY_GROUPS_USAGE_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_USAGE_AUDIT\\",\\"deleteUnusedSecurityGroups\\":true,\\"coalesceRedundantSecurityGroups\\":true}"</code> </p> </li> <li> <p>Specification for <code>SHIELD_ADVANCED</code> for Amazon CloudFront distributions </p> <p> <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED|IGNORED|DISABLED\\", \\"automaticResponseAction\\":\\"BLOCK|COUNT\\"}, \\"overrideCustomerWebaclClassic\\":true|false}"</code> </p> <p>For example: <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED\\", \\"automaticResponseAction\\":\\"COUNT\\"}}"</code> </p> <p>The default value for <code>automaticResponseStatus</code> is <code>IGNORED</code>. The value for <code>automaticResponseAction</code> is only required when <code>automaticResponseStatus</code> is set to <code>ENABLED</code>. The default value for <code>overrideCustomerWebaclClassic</code> is <code>false</code>.</p> <p>For other resource types that you can protect with a Shield Advanced policy, this <code>ManagedServiceData</code> configuration is an empty string.</p> </li> <li> <p>Example: <code>WAFV2</code> - Account takeover prevention and Bot Control managed rule groups, and rule action override </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesATPRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesATPRuleSet\\":{\\"loginPath\\":\\"/loginpath\\",\\"requestInspection\\":{\\"payloadType\\":\\"FORM_ENCODED|JSON\\",\\"usernameField\\":{\\"identifier\\":\\"/form/username\\"},\\"passwordField\\":{\\"identifier\\":\\"/form/password\\"}}}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true},{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesBotControlRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesBotControlRuleSet\\":{\\"inspectionLevel\\":\\"TARGETED|COMMON\\"}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true,\\"ruleActionOverrides\\":[{\\"name\\":\\"Rule1\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}},{\\"name\\":\\"Rule2\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <ul> <li> <p>Fraud Control account takeover prevention (ATP) - For information about the properties available for <code>AWSManagedRulesATPRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesATPRuleSet.html">AWSManagedRulesATPRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Bot Control - For information about <code>AWSManagedRulesBotControlRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesBotControlRuleSet.html">AWSManagedRulesBotControlRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Rule action overrides - Firewall Manager supports rule action overrides only for managed rule groups. To configure a <code>RuleActionOverrides</code> add the <code>Name</code> of the rule to override, and <code>ActionToUse</code>, which is the new action to use for the rule. For information about using rule action override, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_RuleActionOverride.html">RuleActionOverride</a> in the <i>WAF API Reference</i>.</p> </li> </ul> </li> <li> <p>Example: <code>WAFV2</code> - <code>CAPTCHA</code> and <code>Challenge</code> configs </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true,\\"captchaConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":500}},\\"challengeConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":800}},\\"tokenDomains\\":[\\"google.com\\",\\"amazon.com\\"]}"</code> </p> <p>If you update the policy\'s values for <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code>, Firewall Manager will overwrite your local web ACLs to contain the new value(s). However, if you don\'t update the policy\'s <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code> values, the values in your local web ACLs will remain unchanged. For information about CAPTCHA and Challenge configs, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_CaptchaConfig.html">CaptchaConfig</a> and <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_ChallengeConfig.html">ChallengeConfig</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Example: <code>WAFV2</code> - Firewall Manager support for WAF managed rule group versioning </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":true,\\"version\\":\\"Version_2.0\\",\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesCommonRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[{\\"name\\":\\"NoUserAgent_HEADER\\"}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\":[\\"arn:aws:firehose:us-west-2:12345678912:deliverystream/aws-waf-logs-fms-admin-destination\\"],\\"redactedFields\\":[{\\"redactedFieldType\\":\\"SingleHeader\\",\\"redactedFieldValue\\":\\"Cookies\\"},{\\"redactedFieldType\\":\\"Method\\"}]}}"</code> </p> <p> To use a specific version of a WAF managed rule group in your Firewall Manager policy, you must set <code>versionEnabled</code> to <code>true</code>, and set <code>version</code> to the version you\'d like to use. If you don\'t set <code>versionEnabled</code> to <code>true</code>, or if you omit <code>versionEnabled</code>, then Firewall Manager uses the default version of the WAF managed rule group. </p> </li> <li> <p>Example: <code>WAFV2</code> - Logging configurations </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null, \\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\": {\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\", \\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"} ,\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[], \\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[], \\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\" :null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\" :false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\": [\\"arn:aws:s3:::aws-waf-logs-example-bucket\\"] ,\\"redactedFields\\":[],\\"loggingFilterConfigs\\":{\\"defaultBehavior\\":\\"KEEP\\", \\"filters\\":[{\\"behavior\\":\\"KEEP\\",\\"requirement\\":\\"MEETS_ALL\\", \\"conditions\\":[{\\"actionCondition\\":\\"CAPTCHA\\"},{\\"actionCondition\\": \\"CHALLENGE\\"}, {\\"actionCondition\\":\\"EXCLUDED_AS_COUNT\\"}]}]}},\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <p>Firewall Manager supports Amazon Kinesis Data Firehose and Amazon S3 as the <code>logDestinationConfigs</code> in your <code>loggingConfiguration</code>. For information about WAF logging configurations, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_LoggingConfiguration.html">LoggingConfiguration</a> in the <i>WAF API Reference</i> </p> <p>In the <code>loggingConfiguration</code>, you can specify one <code>logDestinationConfigs</code>. Optionally provide as many as 20 <code>redactedFields</code>. The <code>RedactedFieldType</code> must be one of <code>URI</code>, <code>QUERY_STRING</code>, <code>HEADER</code>, or <code>METHOD</code>.</p> </li> <li> <p>Example: <code>WAF Classic</code> </p> <p> <code>"{\\"type\\": \\"WAF\\", \\"ruleGroups\\": [{\\"id\\":\\"12345678-1bcd-9012-efga-0987654321ab\\", \\"overrideAction\\" : {\\"type\\": \\"COUNT\\"}}], \\"defaultAction\\": {\\"type\\": \\"BLOCK\\"}}"</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PolicyOption: v.optional(
      v.intersect([
        PolicyOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the Network Firewall firewall policy options to configure a centralized deployment model.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Details about the security service that is being used to protect the resources.'),
)

export type SecurityServicePolicyData = v.InferOutput<typeof SecurityServicePolicyDataSchema>

export const ResourceTypeListSchema = v.array(ResourceTypeSchema)

export type ResourceTypeList = v.InferOutput<typeof ResourceTypeListSchema>

export const ResourceTagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceTagKey = v.InferOutput<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(256),
)

export type ResourceTagValue = v.InferOutput<typeof ResourceTagValueSchema>

export const ResourceTagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      ResourceTagKeySchema,
      v.pipe(v.any(), v.description('The resource tag key.')),
    ]),
    Value: v.optional(
      v.intersect([
        ResourceTagValueSchema,
        v.pipe(v.any(), v.description('The resource tag value.')),
      ]),
    ),
  }),
  v.description(
    'The resource tags that Firewall Manager uses to determine if a particular resource should be included or excluded from the Firewall Manager policy. Tags enable you to categorize your Amazon Web Services resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value. Firewall Manager combines the tags with "AND" so that, if you add more than one tag to a policy scope, a resource must have all the specified tags to be included or excluded. For more information, see <a href="https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/tag-editor.html">Working with Tag Editor</a>.',
  ),
)

export type ResourceTag = v.InferOutput<typeof ResourceTagSchema>

export const ResourceTagsSchema = v.pipe(v.array(ResourceTagSchema), v.minLength(0), v.maxLength(8))

export type ResourceTags = v.InferOutput<typeof ResourceTagsSchema>

export const CustomerPolicyScopeIdSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type CustomerPolicyScopeId = v.InferOutput<typeof CustomerPolicyScopeIdSchema>

export const CustomerPolicyScopeIdListSchema = v.array(CustomerPolicyScopeIdSchema)

export type CustomerPolicyScopeIdList = v.InferOutput<typeof CustomerPolicyScopeIdListSchema>

export const CustomerPolicyScopeMapSchema = v.record(v.string(), CustomerPolicyScopeIdListSchema)

export type CustomerPolicyScopeMap = v.InferOutput<typeof CustomerPolicyScopeMapSchema>

export const ResourceSetIdsSchema = v.array(Base62IdSchema)

export type ResourceSetIds = v.InferOutput<typeof ResourceSetIdsSchema>

export const ResourceDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(256),
)

export type ResourceDescription = v.InferOutput<typeof ResourceDescriptionSchema>

export const CustomerPolicyStatusSchema = v.picklist(['ACTIVE', 'OUT_OF_ADMIN_SCOPE'])

export type CustomerPolicyStatus = v.InferOutput<typeof CustomerPolicyStatusSchema>

export const PolicySchema = v.pipe(
  v.object({
    PolicyId: v.optional(
      v.intersect([
        PolicyIdSchema,
        v.pipe(v.any(), v.description('The ID of the Firewall Manager policy.')),
      ]),
    ),
    PolicyName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the Firewall Manager policy.')),
    ]),
    PolicyUpdateToken: v.optional(
      v.intersect([
        PolicyUpdateTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for each update to the policy. When issuing a <code>PutPolicy</code> request, the <code>PolicyUpdateToken</code> in the request must match the <code>PolicyUpdateToken</code> of the current policy version. To get the <code>PolicyUpdateToken</code> of the current policy version, use a <code>GetPolicy</code> request.',
          ),
        ),
      ]),
    ),
    SecurityServicePolicyData: v.intersect([
      SecurityServicePolicyDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details about the security service that is being used to protect the resources.',
        ),
      ),
    ]),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. To apply this policy to multiple resource types, specify a resource type of <code>ResourceTypeList</code> and then specify the resource types in a <code>ResourceTypeList</code>.</p> <p>For WAF and Shield Advanced, resource types include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::ElasticLoadBalancing::LoadBalancer</code>, <code>AWS::EC2::EIP</code>, and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.</p>',
        ),
      ),
    ]),
    ResourceTypeList: v.optional(
      v.intersect([
        ResourceTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>ResourceType</code> objects. Use this only to specify multiple resource types. To specify a single resource type, use <code>ResourceType</code>.',
          ),
        ),
      ]),
    ),
    ResourceTags: v.optional(
      v.intersect([
        ResourceTagsSchema,
        v.pipe(v.any(), v.description('An array of <code>ResourceTag</code> objects.')),
      ]),
    ),
    ExcludeResourceTags: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If set to <code>True</code>, resources with the tags that are specified in the <code>ResourceTag</code> array are not in scope of the policy. If set to <code>False</code>, and the <code>ResourceTag</code> array is not null, only resources with the specified tags are in scope of the policy.',
        ),
      ),
    ]),
    RemediationEnabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Indicates if the policy should be automatically applied to new resources.'),
      ),
    ]),
    DeleteUnusedFMManagedResources: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
          ),
        ),
      ]),
    ),
    IncludeMap: v.optional(
      v.intersect([
        CustomerPolicyScopeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to include in the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ExcludeMap: v.optional(
      v.intersect([
        CustomerPolicyScopeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to exclude from the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ResourceSetIds: v.optional(
      v.intersect([
        ResourceSetIdsSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifiers of the resource sets used by the policy.'),
        ),
      ]),
    ),
    PolicyDescription: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('The definition of the Network Firewall firewall policy.')),
      ]),
    ),
    PolicyStatus: v.optional(
      v.intersect([
        CustomerPolicyStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.description('An Firewall Manager policy.'),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const GetPolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      PolicySchema,
      v.pipe(v.any(), v.description('Information about the specified Firewall Manager policy.')),
    ]),
    PolicyArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the specified policy.')),
    ]),
  }),
)

export type GetPolicyResponse = v.InferOutput<typeof GetPolicyResponseSchema>

export const GetPolicyRequestSchema = v.object({
  PolicyId: v.intersect([
    PolicyIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Firewall Manager policy that you want the details for.'),
    ),
  ]),
})

export type GetPolicyRequest = v.InferOutput<typeof GetPolicyRequestSchema>

export const InvalidTypeExceptionSchema = v.any()

export type InvalidTypeException = v.InferOutput<typeof InvalidTypeExceptionSchema>

export const ProtectionDataSchema = v.string()

export type ProtectionData = v.InferOutput<typeof ProtectionDataSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const GetProtectionStatusResponseSchema = v.partial(
  v.object({
    AdminAccountId: v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Firewall Manager administrator account for this policy.'),
      ),
    ]),
    ServiceType: v.intersect([
      SecurityServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The service type that is protected by the policy. Currently, this is always <code>SHIELD_ADVANCED</code>.',
        ),
      ),
    ]),
    Data: v.intersect([
      ProtectionDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Details about the attack, including the following:</p> <ul> <li> <p>Attack type</p> </li> <li> <p>Account ID</p> </li> <li> <p>ARN of the resource attacked</p> </li> <li> <p>Start time of the attack</p> </li> <li> <p>End time of the attack (ongoing attacks will not have an end time)</p> </li> </ul> <p>The details are in JSON format. </p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If you have more objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more objects, submit another <code>GetProtectionStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.</p> <p>Amazon Web Services SDKs provide auto-pagination that identify <code>NextToken</code> in a response and make subsequent request calls automatically on your behalf. However, this feature is not supported by <code>GetProtectionStatus</code>. You must submit subsequent requests with <code>NextToken</code> using your own processes. </p>',
        ),
      ),
    ]),
  }),
)

export type GetProtectionStatusResponse = v.InferOutput<typeof GetProtectionStatusResponseSchema>

export const PaginationMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type PaginationMaxResults = v.InferOutput<typeof PaginationMaxResultsSchema>

export const GetProtectionStatusRequestSchema = v.object({
  PolicyId: v.intersect([
    PolicyIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the policy for which you want to get the attack information.'),
    ),
  ]),
  MemberAccountId: v.optional(
    v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account that is in scope of the policy that you want to get the details for.',
        ),
      ),
    ]),
  ),
  StartTime: v.optional(
    v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
        ),
      ),
    ]),
  ),
  EndTime: v.optional(
    v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> and you have more objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response, which you can use to retrieve another group of objects. For the second and subsequent <code>GetProtectionStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of objects.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of objects that you want Firewall Manager to return for this request. If you have more objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of objects.',
        ),
      ),
    ]),
  ),
})

export type GetProtectionStatusRequest = v.InferOutput<typeof GetProtectionStatusRequestSchema>

export const ProtocolsListSchema = v.array(ProtocolSchema)

export type ProtocolsList = v.InferOutput<typeof ProtocolsListSchema>

export const PreviousProtocolsListSchema = v.record(v.string(), ProtocolsListSchema)

export type PreviousProtocolsList = v.InferOutput<typeof PreviousProtocolsListSchema>

export const ProtocolsListDataSchema = v.pipe(
  v.object({
    ListId: v.optional(
      v.intersect([
        ListIdSchema,
        v.pipe(v.any(), v.description('The ID of the Firewall Manager protocols list.')),
      ]),
    ),
    ListName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the Firewall Manager protocols list.')),
    ]),
    ListUpdateToken: v.optional(
      v.intersect([
        UpdateTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
          ),
        ),
      ]),
    ),
    CreateTime: v.optional(
      v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the Firewall Manager protocols list was created.'),
        ),
      ]),
    ),
    LastUpdateTime: v.optional(
      v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the Firewall Manager protocols list was last updated.'),
        ),
      ]),
    ),
    ProtocolsList: v.intersect([
      ProtocolsListSchema,
      v.pipe(
        v.any(),
        v.description('An array of protocols in the Firewall Manager protocols list.'),
      ),
    ]),
    PreviousProtocolsList: v.optional(
      v.intersect([
        PreviousProtocolsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of previous version numbers to their corresponding protocol arrays.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An Firewall Manager protocols list.'),
)

export type ProtocolsListData = v.InferOutput<typeof ProtocolsListDataSchema>

export const GetProtocolsListResponseSchema = v.partial(
  v.object({
    ProtocolsList: v.intersect([
      ProtocolsListDataSchema,
      v.pipe(
        v.any(),
        v.description('Information about the specified Firewall Manager protocols list.'),
      ),
    ]),
    ProtocolsListArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the specified protocols list.'),
      ),
    ]),
  }),
)

export type GetProtocolsListResponse = v.InferOutput<typeof GetProtocolsListResponseSchema>

export const GetProtocolsListRequestSchema = v.object({
  ListId: v.intersect([
    ListIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Firewall Manager protocols list that you want the details for.'),
    ),
  ]),
  DefaultList: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
        ),
      ),
    ]),
  ),
})

export type GetProtocolsListRequest = v.InferOutput<typeof GetProtocolsListRequestSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(256),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ResourceSetStatusSchema = v.picklist(['ACTIVE', 'OUT_OF_ADMIN_SCOPE'])

export type ResourceSetStatus = v.InferOutput<typeof ResourceSetStatusSchema>

export const ResourceSetSchema = v.pipe(
  v.object({
    Id: v.optional(
      v.intersect([
        Base62IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the resource set.')),
      ]),
    ),
    UpdateToken: v.optional(
      v.intersect([
        UpdateTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An optional token that you can use for optimistic locking. Firewall Manager returns a token to your requests that access the resource set. The token marks the state of the resource set resource at the time of the request. Update tokens are not allowed when creating a resource set. After creation, each subsequent update call to the resource set requires the update token. </p> <p>To make an unconditional change to the resource set, omit the token in your update request. Without the token, Firewall Manager performs your updates regardless of whether the resource set has changed since you last retrieved it.</p> <p>To make a conditional change to the resource set, provide the token in your update request. Firewall Manager uses the token to ensure that the resource set hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the resource set again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
          ),
        ),
      ]),
    ),
    ResourceTypeList: v.intersect([
      ResourceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Determines the resources that can be associated to the resource set. Depending on your setting for max results and the number of resource sets, a single call might not return the full list.',
        ),
      ),
    ]),
    LastUpdateTime: v.optional(
      v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('The last time that the resource set was changed.')),
      ]),
    ),
    ResourceSetStatus: v.optional(
      v.intersect([
        ResourceSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.description('A set of resources to include in a policy.'),
)

export type ResourceSet = v.InferOutput<typeof ResourceSetSchema>

export const GetResourceSetResponseSchema = v.object({
  ResourceSet: v.intersect([
    ResourceSetSchema,
    v.pipe(v.any(), v.description('Information about the specified resource set.')),
  ]),
  ResourceSetArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource set.')),
  ]),
})

export type GetResourceSetResponse = v.InferOutput<typeof GetResourceSetResponseSchema>

export const GetResourceSetRequestSchema = v.object({
  Identifier: v.intersect([
    Base62IdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the resource set, used in a request to refer to the resource set.',
      ),
    ),
  ]),
})

export type GetResourceSetRequest = v.InferOutput<typeof GetResourceSetRequestSchema>

export const MarketplaceSubscriptionOnboardingStatusSchema = v.picklist([
  'NO_SUBSCRIPTION',
  'NOT_COMPLETE',
  'COMPLETE',
])

export type MarketplaceSubscriptionOnboardingStatus = v.InferOutput<
  typeof MarketplaceSubscriptionOnboardingStatusSchema
>

export const GetThirdPartyFirewallAssociationStatusResponseSchema = v.partial(
  v.object({
    ThirdPartyFirewallStatus: v.intersect([
      ThirdPartyFirewallAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The current status for setting a Firewall Manager policy administrators account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
        ),
      ),
    ]),
    MarketplaceOnboardingStatus: v.intersect([
      MarketplaceSubscriptionOnboardingStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status for subscribing to the third-party firewall vendor in the Amazon Web Services Marketplace.</p> <ul> <li> <p> <code>NO_SUBSCRIPTION</code> - The Firewall Manager policy administrator isn't subscribed to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The Firewall Manager policy administrator is in the process of subscribing to the third-party firewall service in the Amazon Web Services Marketplace, but doesn't yet have an active subscription.</p> </li> <li> <p> <code>COMPLETE</code> - The Firewall Manager policy administrator has an active subscription to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type GetThirdPartyFirewallAssociationStatusResponse = v.InferOutput<
  typeof GetThirdPartyFirewallAssociationStatusResponseSchema
>

export const GetThirdPartyFirewallAssociationStatusRequestSchema = v.object({
  ThirdPartyFirewall: v.intersect([
    ThirdPartyFirewallSchema,
    v.pipe(v.any(), v.description('The name of the third-party firewall vendor.')),
  ]),
})

export type GetThirdPartyFirewallAssociationStatusRequest = v.InferOutput<
  typeof GetThirdPartyFirewallAssociationStatusRequestSchema
>

export const ViolationTargetSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type ViolationTarget = v.InferOutput<typeof ViolationTargetSchema>

export const ReferenceRuleSchema = v.string()

export type ReferenceRule = v.InferOutput<typeof ReferenceRuleSchema>

export const TargetViolationReasonSchema = v.pipe(
  v.string(),
  v.regex(/\w+/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TargetViolationReason = v.InferOutput<typeof TargetViolationReasonSchema>

export const TargetViolationReasonsSchema = v.array(TargetViolationReasonSchema)

export type TargetViolationReasons = v.InferOutput<typeof TargetViolationReasonsSchema>

export const PartialMatchSchema = v.pipe(
  v.partial(
    v.object({
      Reference: v.intersect([
        ReferenceRuleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reference rule from the primary security group of the Firewall Manager policy.',
          ),
        ),
      ]),
      TargetViolationReasons: v.intersect([
        TargetViolationReasonsSchema,
        v.pipe(v.any(), v.description('The violation reason.')),
      ]),
    }),
  ),
  v.description(
    'The reference rule that partially matches the <code>ViolationTarget</code> rule and violation reason.',
  ),
)

export type PartialMatch = v.InferOutput<typeof PartialMatchSchema>

export const PartialMatchesSchema = v.array(PartialMatchSchema)

export type PartialMatches = v.InferOutput<typeof PartialMatchesSchema>

export const RemediationActionTypeSchema = v.picklist(['REMOVE', 'MODIFY'])

export type RemediationActionType = v.InferOutput<typeof RemediationActionTypeSchema>

export const RemediationActionDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type RemediationActionDescription = v.InferOutput<typeof RemediationActionDescriptionSchema>

export const CIDRSchema = v.pipe(
  v.string(),
  v.regex(/[a-f0-9:.\/]+/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type CIDR = v.InferOutput<typeof CIDRSchema>

export const SecurityGroupRuleDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      IPV4Range: v.intersect([
        CIDRSchema,
        v.pipe(v.any(), v.description('The IPv4 ranges for the security group rule.')),
      ]),
      IPV6Range: v.intersect([
        CIDRSchema,
        v.pipe(v.any(), v.description('The IPv6 ranges for the security group rule.')),
      ]),
      PrefixListId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the prefix list for the security group rule.')),
      ]),
      Protocol: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number.',
          ),
        ),
      ]),
      FromPort: v.intersect([
        IPPortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number. A value of <code>-1</code> indicates all ICMP/ICMPv6 types.',
          ),
        ),
      ]),
      ToPort: v.intersect([
        IPPortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code. A value of <code>-1</code> indicates all ICMP/ICMPv6 codes.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a set of permissions for a security group rule.'),
)

export type SecurityGroupRuleDescription = v.InferOutput<typeof SecurityGroupRuleDescriptionSchema>

export const SecurityGroupRemediationActionSchema = v.pipe(
  v.partial(
    v.object({
      RemediationActionType: v.intersect([
        RemediationActionTypeSchema,
        v.pipe(v.any(), v.description('The remediation action that will be performed.')),
      ]),
      Description: v.intersect([
        RemediationActionDescriptionSchema,
        v.pipe(v.any(), v.description('Brief description of the action that will be performed.')),
      ]),
      RemediationResult: v.intersect([
        SecurityGroupRuleDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The final state of the rule specified in the <code>ViolationTarget</code> after it is remediated.',
          ),
        ),
      ]),
      IsDefaultAction: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates if the current action is the default action.')),
      ]),
    }),
  ),
  v.description('Remediation option for the rule specified in the <code>ViolationTarget</code>.'),
)

export type SecurityGroupRemediationAction = v.InferOutput<
  typeof SecurityGroupRemediationActionSchema
>

export const SecurityGroupRemediationActionsSchema = v.array(SecurityGroupRemediationActionSchema)

export type SecurityGroupRemediationActions = v.InferOutput<
  typeof SecurityGroupRemediationActionsSchema
>

export const AwsVPCSecurityGroupViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('The security group rule that is being evaluated.')),
      ]),
      ViolationTargetDescription: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('A description of the security group that violates the policy.'),
        ),
      ]),
      PartialMatches: v.intersect([
        PartialMatchesSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of rules specified in the security group of the Firewall Manager policy that partially match the <code>ViolationTarget</code> rule.',
          ),
        ),
      ]),
      PossibleSecurityGroupRemediationActions: v.intersect([
        SecurityGroupRemediationActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Remediation options for the rule specified in the <code>ViolationTarget</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Violation detail for the rule violation in a security group when compared to the primary security group of the Firewall Manager policy.',
  ),
)

export type AwsVPCSecurityGroupViolation = v.InferOutput<typeof AwsVPCSecurityGroupViolationSchema>

export const ResourceIdListSchema = v.array(ResourceIdSchema)

export type ResourceIdList = v.InferOutput<typeof ResourceIdListSchema>

export const AwsEc2NetworkInterfaceViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('The resource ID of the network interface.')),
      ]),
      ViolatingSecurityGroups: v.intersect([
        ResourceIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of security groups that violate the rules specified in the primary security group of the Firewall Manager policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Violation detail for network interfaces associated with an EC2 instance.'),
)

export type AwsEc2NetworkInterfaceViolation = v.InferOutput<
  typeof AwsEc2NetworkInterfaceViolationSchema
>

export const AwsEc2NetworkInterfaceViolationsSchema = v.array(AwsEc2NetworkInterfaceViolationSchema)

export type AwsEc2NetworkInterfaceViolations = v.InferOutput<
  typeof AwsEc2NetworkInterfaceViolationsSchema
>

export const AwsEc2InstanceViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('The resource ID of the EC2 instance.')),
      ]),
      AwsEc2NetworkInterfaceViolations: v.intersect([
        AwsEc2NetworkInterfaceViolationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Violation detail for network interfaces associated with the EC2 instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Violation detail for an EC2 instance resource.'),
)

export type AwsEc2InstanceViolation = v.InferOutput<typeof AwsEc2InstanceViolationSchema>

export const NetworkFirewallMissingFirewallViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(
          v.any(),
          v.description("The ID of the Network Firewall or VPC resource that's in violation."),
        ),
      ]),
      VPC: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The resource ID of the VPC associated with a violating subnet.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('The Availability Zone of a violating subnet. ')),
      ]),
      TargetViolationReason: v.intersect([
        TargetViolationReasonSchema,
        v.pipe(
          v.any(),
          v.description('The reason the resource has this violation, if one is available. '),
        ),
      ]),
    }),
  ),
  v.description(
    "Violation detail for Network Firewall for a subnet that doesn't have a Firewall Manager managed firewall in its VPC. ",
  ),
)

export type NetworkFirewallMissingFirewallViolation = v.InferOutput<
  typeof NetworkFirewallMissingFirewallViolationSchema
>

export const NetworkFirewallMissingSubnetViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(
          v.any(),
          v.description("The ID of the Network Firewall or VPC resource that's in violation."),
        ),
      ]),
      VPC: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The resource ID of the VPC associated with a violating subnet.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('The Availability Zone of a violating subnet. ')),
      ]),
      TargetViolationReason: v.intersect([
        TargetViolationReasonSchema,
        v.pipe(
          v.any(),
          v.description('The reason the resource has this violation, if one is available. '),
        ),
      ]),
    }),
  ),
  v.description(
    "Violation detail for Network Firewall for an Availability Zone that's missing the expected Firewall Manager managed subnet.",
  ),
)

export type NetworkFirewallMissingSubnetViolation = v.InferOutput<
  typeof NetworkFirewallMissingSubnetViolationSchema
>

export const NetworkFirewallMissingExpectedRTViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(
          v.any(),
          v.description("The ID of the Network Firewall or VPC resource that's in violation."),
        ),
      ]),
      VPC: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The resource ID of the VPC associated with a violating subnet.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('The Availability Zone of a violating subnet. ')),
      ]),
      CurrentRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID of the current route table that's associated with the subnet, if one is available.",
          ),
        ),
      ]),
      ExpectedRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource ID of the route table that should be associated with the subnet.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Violation detail for Network Firewall for a subnet that's not associated to the expected Firewall Manager managed route table.",
  ),
)

export type NetworkFirewallMissingExpectedRTViolation = v.InferOutput<
  typeof NetworkFirewallMissingExpectedRTViolationSchema
>

export const NetworkFirewallResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type NetworkFirewallResourceName = v.InferOutput<typeof NetworkFirewallResourceNameSchema>

export const StatelessRuleGroupPrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(65535),
)

export type StatelessRuleGroupPriority = v.InferOutput<typeof StatelessRuleGroupPrioritySchema>

export const StatelessRuleGroupSchema = v.pipe(
  v.partial(
    v.object({
      RuleGroupName: v.intersect([
        NetworkFirewallResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the rule group.')),
      ]),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The resource ID of the rule group.')),
      ]),
      Priority: v.intersect([
        StatelessRuleGroupPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            'The priority of the rule group. Network Firewall evaluates the stateless rule groups in a firewall policy starting from the lowest priority setting. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Network Firewall stateless rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  ),
)

export type StatelessRuleGroup = v.InferOutput<typeof StatelessRuleGroupSchema>

export const StatelessRuleGroupListSchema = v.array(StatelessRuleGroupSchema)

export type StatelessRuleGroupList = v.InferOutput<typeof StatelessRuleGroupListSchema>

export const NetworkFirewallActionSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type NetworkFirewallAction = v.InferOutput<typeof NetworkFirewallActionSchema>

export const NetworkFirewallActionListSchema = v.array(NetworkFirewallActionSchema)

export type NetworkFirewallActionList = v.InferOutput<typeof NetworkFirewallActionListSchema>

export const PriorityNumberSchema = v.pipe(v.number(), v.integer())

export type PriorityNumber = v.InferOutput<typeof PriorityNumberSchema>

export const NetworkFirewallOverrideActionSchema = v.literal('DROP_TO_ALERT')

export type NetworkFirewallOverrideAction = v.InferOutput<
  typeof NetworkFirewallOverrideActionSchema
>

export const NetworkFirewallStatefulRuleGroupOverrideSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        NetworkFirewallOverrideActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The setting that allows the policy owner to change the behavior of the rule group within a policy.',
  ),
)

export type NetworkFirewallStatefulRuleGroupOverride = v.InferOutput<
  typeof NetworkFirewallStatefulRuleGroupOverrideSchema
>

export const StatefulRuleGroupSchema = v.pipe(
  v.partial(
    v.object({
      RuleGroupName: v.intersect([
        NetworkFirewallResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the rule group.')),
      ]),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The resource ID of the rule group.')),
      ]),
      Priority: v.intersect([
        PriorityNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single Network Firewall firewall policy. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p> Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy. For information about </p> <p> You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
          ),
        ),
      ]),
      Override: v.intersect([
        NetworkFirewallStatefulRuleGroupOverrideSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action that allows the policy owner to override the behavior of the rule group within a policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Network Firewall stateful rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  ),
)

export type StatefulRuleGroup = v.InferOutput<typeof StatefulRuleGroupSchema>

export const StatefulRuleGroupListSchema = v.array(StatefulRuleGroupSchema)

export type StatefulRuleGroupList = v.InferOutput<typeof StatefulRuleGroupListSchema>

export const RuleOrderSchema = v.picklist(['STRICT_ORDER', 'DEFAULT_ACTION_ORDER'])

export type RuleOrder = v.InferOutput<typeof RuleOrderSchema>

export const StatefulEngineOptionsSchema = v.pipe(
  v.partial(
    v.object({
      RuleOrder: v.intersect([
        RuleOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configuration settings for the handling of the stateful rule groups in a Network Firewall firewall policy.',
  ),
)

export type StatefulEngineOptions = v.InferOutput<typeof StatefulEngineOptionsSchema>

export const NetworkFirewallPolicyDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      StatelessRuleGroups: v.intersect([
        StatelessRuleGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stateless rule groups that are used in the Network Firewall firewall policy. ',
          ),
        ),
      ]),
      StatelessDefaultActions: v.intersect([
        NetworkFirewallActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The actions to take on packets that don't match any of the stateless rule groups. ",
          ),
        ),
      ]),
      StatelessFragmentDefaultActions: v.intersect([
        NetworkFirewallActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The actions to take on packet fragments that don't match any of the stateless rule groups. ",
          ),
        ),
      ]),
      StatelessCustomActions: v.intersect([
        NetworkFirewallActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Names of custom actions that are available for use in the stateless default actions settings.',
          ),
        ),
      ]),
      StatefulRuleGroups: v.intersect([
        StatefulRuleGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stateful rule groups that are used in the Network Firewall firewall policy. ',
          ),
        ),
      ]),
      StatefulDefaultActions: v.intersect([
        NetworkFirewallActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default actions to take on a packet that doesn't match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p> Valid values of the stateful default action: </p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul>",
          ),
        ),
      ]),
      StatefulEngineOptions: v.intersect([
        StatefulEngineOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The definition of the Network Firewall firewall policy.'),
)

export type NetworkFirewallPolicyDescription = v.InferOutput<
  typeof NetworkFirewallPolicyDescriptionSchema
>

export const NetworkFirewallPolicyModifiedViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(
          v.any(),
          v.description("The ID of the Network Firewall or VPC resource that's in violation."),
        ),
      ]),
      CurrentPolicyDescription: v.intersect([
        NetworkFirewallPolicyDescriptionSchema,
        v.pipe(
          v.any(),
          v.description("The policy that's currently in use in the individual account. "),
        ),
      ]),
      ExpectedPolicyDescription: v.intersect([
        NetworkFirewallPolicyDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy that should be in use in the individual account in order to be compliant. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Violation detail for Network Firewall for a firewall policy that has a different <a>NetworkFirewallPolicyDescription</a> than is required by the Firewall Manager policy. ',
  ),
)

export type NetworkFirewallPolicyModifiedViolation = v.InferOutput<
  typeof NetworkFirewallPolicyModifiedViolationSchema
>

export const DestinationTypeSchema = v.picklist(['IPV4', 'IPV6', 'PREFIX_LIST'])

export type DestinationType = v.InferOutput<typeof DestinationTypeSchema>

export const TargetTypeSchema = v.picklist([
  'GATEWAY',
  'CARRIER_GATEWAY',
  'INSTANCE',
  'LOCAL_GATEWAY',
  'NAT_GATEWAY',
  'NETWORK_INTERFACE',
  'VPC_ENDPOINT',
  'VPC_PEERING_CONNECTION',
  'EGRESS_ONLY_INTERNET_GATEWAY',
  'TRANSIT_GATEWAY',
])

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const RouteSchema = v.pipe(
  v.partial(
    v.object({
      DestinationType: v.intersect([
        DestinationTypeSchema,
        v.pipe(v.any(), v.description('The type of destination for the route.')),
      ]),
      TargetType: v.intersect([
        TargetTypeSchema,
        v.pipe(v.any(), v.description('The type of target for the route.')),
      ]),
      Destination: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('The destination of the route.')),
      ]),
      Target: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description("The route's target.")),
      ]),
    }),
  ),
  v.description('Describes a route in a route table.'),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const RoutesSchema = v.array(RouteSchema)

export type Routes = v.InferOutput<typeof RoutesSchema>

export const LengthBoundedStringListSchema = v.array(LengthBoundedStringSchema)

export type LengthBoundedStringList = v.InferOutput<typeof LengthBoundedStringListSchema>

export const ExpectedRouteSchema = v.pipe(
  v.partial(
    v.object({
      IpV4Cidr: v.intersect([
        CIDRSchema,
        v.pipe(v.any(), v.description('Information about the IPv4 CIDR block.')),
      ]),
      PrefixListId: v.intersect([
        CIDRSchema,
        v.pipe(
          v.any(),
          v.description('Information about the ID of the prefix list for the route.'),
        ),
      ]),
      IpV6Cidr: v.intersect([
        CIDRSchema,
        v.pipe(v.any(), v.description('Information about the IPv6 CIDR block.')),
      ]),
      ContributingSubnets: v.intersect([
        ResourceIdListSchema,
        v.pipe(v.any(), v.description('Information about the contributing subnets.')),
      ]),
      AllowedTargets: v.intersect([
        LengthBoundedStringListSchema,
        v.pipe(v.any(), v.description('Information about the allowed targets.')),
      ]),
      RouteTableId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the route table ID.')),
      ]),
    }),
  ),
  v.description('Information about the expected route in the route table.'),
)

export type ExpectedRoute = v.InferOutput<typeof ExpectedRouteSchema>

export const ExpectedRoutesSchema = v.array(ExpectedRouteSchema)

export type ExpectedRoutes = v.InferOutput<typeof ExpectedRoutesSchema>

export const NetworkFirewallInternetTrafficNotInspectedViolationSchema = v.pipe(
  v.partial(
    v.object({
      SubnetId: v.intersect([ResourceIdSchema, v.pipe(v.any(), v.description('The subnet ID.'))]),
      SubnetAvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('The subnet Availability Zone.')),
      ]),
      RouteTableId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the route table ID.')),
      ]),
      ViolatingRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The route or routes that are in violation.')),
      ]),
      IsRouteTableUsedInDifferentAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about whether the route table is used in another Availability Zone.',
          ),
        ),
      ]),
      CurrentFirewallSubnetRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('Information about the subnet route table for the current firewall.'),
        ),
      ]),
      ExpectedFirewallEndpoint: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The expected endpoint for the current firewall.')),
      ]),
      FirewallSubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The firewall subnet ID.')),
      ]),
      ExpectedFirewallSubnetRoutes: v.intersect([
        ExpectedRoutesSchema,
        v.pipe(v.any(), v.description('The firewall subnet routes that are expected.')),
      ]),
      ActualFirewallSubnetRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The actual firewall subnet routes.')),
      ]),
      InternetGatewayId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The internet gateway ID.')),
      ]),
      CurrentInternetGatewayRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The current route table for the internet gateway.')),
      ]),
      ExpectedInternetGatewayRoutes: v.intersect([
        ExpectedRoutesSchema,
        v.pipe(v.any(), v.description('The internet gateway routes that are expected.')),
      ]),
      ActualInternetGatewayRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The actual internet gateway routes.')),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID.')),
      ]),
    }),
  ),
  v.description(
    "Violation detail for the subnet for which internet traffic that hasn't been inspected.",
  ),
)

export type NetworkFirewallInternetTrafficNotInspectedViolation = v.InferOutput<
  typeof NetworkFirewallInternetTrafficNotInspectedViolationSchema
>

export const NetworkFirewallInvalidRouteConfigurationViolationSchema = v.pipe(
  v.partial(
    v.object({
      AffectedSubnets: v.intersect([
        ResourceIdListSchema,
        v.pipe(v.any(), v.description('The subnets that are affected.')),
      ]),
      RouteTableId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The route table ID.')),
      ]),
      IsRouteTableUsedInDifferentAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about whether the route table is used in another Availability Zone.',
          ),
        ),
      ]),
      ViolatingRoute: v.intersect([
        RouteSchema,
        v.pipe(v.any(), v.description("The route that's in violation.")),
      ]),
      CurrentFirewallSubnetRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The subnet route table for the current firewall.')),
      ]),
      ExpectedFirewallEndpoint: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description("The firewall endpoint that's expected.")),
      ]),
      ActualFirewallEndpoint: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The actual firewall endpoint.')),
      ]),
      ExpectedFirewallSubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The expected subnet ID for the firewall.')),
      ]),
      ActualFirewallSubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The actual subnet ID for the firewall.')),
      ]),
      ExpectedFirewallSubnetRoutes: v.intersect([
        ExpectedRoutesSchema,
        v.pipe(v.any(), v.description('The firewall subnet routes that are expected.')),
      ]),
      ActualFirewallSubnetRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The actual firewall subnet routes that are expected.')),
      ]),
      InternetGatewayId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The internet gateway ID.')),
      ]),
      CurrentInternetGatewayRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The route table for the current internet gateway.')),
      ]),
      ExpectedInternetGatewayRoutes: v.intersect([
        ExpectedRoutesSchema,
        v.pipe(v.any(), v.description('The expected routes for the internet gateway.')),
      ]),
      ActualInternetGatewayRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The actual internet gateway routes.')),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID.')),
      ]),
    }),
  ),
  v.description(
    "Violation detail for the improperly configured subnet route. It's possible there is a missing route table route, or a configuration that causes traffic to cross an Availability Zone boundary.",
  ),
)

export type NetworkFirewallInvalidRouteConfigurationViolation = v.InferOutput<
  typeof NetworkFirewallInvalidRouteConfigurationViolationSchema
>

export const NetworkFirewallBlackHoleRouteDetectedViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('The subnet that has an inactive state.')),
      ]),
      RouteTableId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the route table ID.')),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID.')),
      ]),
      ViolatingRoutes: v.intersect([
        RoutesSchema,
        v.pipe(
          v.any(),
          v.description('Information about the route or routes that are in violation.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Violation detail for an internet gateway route with an inactive state in the customer subnet route table or Network Firewall subnet route table.',
  ),
)

export type NetworkFirewallBlackHoleRouteDetectedViolation = v.InferOutput<
  typeof NetworkFirewallBlackHoleRouteDetectedViolationSchema
>

export const NetworkFirewallUnexpectedFirewallRoutesViolationSchema = v.pipe(
  v.partial(
    v.object({
      FirewallSubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The subnet ID for the firewall.')),
      ]),
      ViolatingRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The routes that are in violation.')),
      ]),
      RouteTableId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the route table.')),
      ]),
      FirewallEndpoint: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The endpoint of the firewall.')),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID.')),
      ]),
    }),
  ),
  v.description("Violation detail for an unexpected route that's present in a route table."),
)

export type NetworkFirewallUnexpectedFirewallRoutesViolation = v.InferOutput<
  typeof NetworkFirewallUnexpectedFirewallRoutesViolationSchema
>

export const NetworkFirewallUnexpectedGatewayRoutesViolationSchema = v.pipe(
  v.partial(
    v.object({
      GatewayId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the gateway ID.')),
      ]),
      ViolatingRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The routes that are in violation.')),
      ]),
      RouteTableId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the route table.')),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID.')),
      ]),
    }),
  ),
  v.description(
    'Violation detail for an unexpected gateway route that’s present in a route table.',
  ),
)

export type NetworkFirewallUnexpectedGatewayRoutesViolation = v.InferOutput<
  typeof NetworkFirewallUnexpectedGatewayRoutesViolationSchema
>

export const NetworkFirewallMissingExpectedRoutesViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('The target of the violation.')),
      ]),
      ExpectedRoutes: v.intersect([
        ExpectedRoutesSchema,
        v.pipe(v.any(), v.description('The expected routes.')),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID.')),
      ]),
    }),
  ),
  v.description('Violation detail for an expected route missing in Network Firewall.'),
)

export type NetworkFirewallMissingExpectedRoutesViolation = v.InferOutput<
  typeof NetworkFirewallMissingExpectedRoutesViolationSchema
>

export const DnsRuleGroupPrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(10000),
)

export type DnsRuleGroupPriority = v.InferOutput<typeof DnsRuleGroupPrioritySchema>

export const DnsRuleGroupPrioritiesSchema = v.array(DnsRuleGroupPrioritySchema)

export type DnsRuleGroupPriorities = v.InferOutput<typeof DnsRuleGroupPrioritiesSchema>

export const DnsRuleGroupPriorityConflictViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID. ')),
      ]),
      ViolationTargetDescription: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A description of the violation that specifies the VPC and the rule group that's already associated with it.",
          ),
        ),
      ]),
      ConflictingPriority: v.intersect([
        DnsRuleGroupPrioritySchema,
        v.pipe(v.any(), v.description('The priority setting of the two conflicting rule groups.')),
      ]),
      ConflictingPolicyId: v.intersect([
        PolicyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the Firewall Manager DNS Firewall policy that was already applied to the VPC. This policy contains the rule group that's already associated with the VPC. ",
          ),
        ),
      ]),
      UnavailablePriorities: v.intersect([
        DnsRuleGroupPrioritiesSchema,
        v.pipe(
          v.any(),
          v.description(
            "The priorities of rule groups that are already associated with the VPC. To retry your operation, choose priority settings that aren't in this list for the rule groups in your new DNS Firewall policy. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
  ),
)

export type DnsRuleGroupPriorityConflictViolation = v.InferOutput<
  typeof DnsRuleGroupPriorityConflictViolationSchema
>

export const DnsDuplicateRuleGroupViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID. ')),
      ]),
      ViolationTargetDescription: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('A description of the violation that specifies the rule group and VPC.'),
        ),
      ]),
    }),
  ),
  v.description(
    "A DNS Firewall rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
  ),
)

export type DnsDuplicateRuleGroupViolation = v.InferOutput<
  typeof DnsDuplicateRuleGroupViolationSchema
>

export const BasicIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)

export type BasicInteger = v.InferOutput<typeof BasicIntegerSchema>

export const DnsRuleGroupLimitExceededViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(v.any(), v.description('Information about the VPC ID. ')),
      ]),
      ViolationTargetDescription: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('A description of the violation that specifies the rule group and VPC.'),
        ),
      ]),
      NumberOfRuleGroupsAlreadyAssociated: v.intersect([
        BasicIntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of rule groups currently associated with the VPC. '),
        ),
      ]),
    }),
  ),
  v.description(
    'The VPC that Firewall Manager was applying a DNS Fireall policy to reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed due to the limit. ',
  ),
)

export type DnsRuleGroupLimitExceededViolation = v.InferOutput<
  typeof DnsRuleGroupLimitExceededViolationSchema
>

export const ActionTargetSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the remediation target.')),
      ]),
      Description: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of the remediation action target.')),
      ]),
    }),
  ),
  v.description('Describes a remediation action target.'),
)

export type ActionTarget = v.InferOutput<typeof ActionTargetSchema>

export const EC2CreateRouteActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of CreateRoute action in Amazon EC2.')),
      ]),
    ),
    DestinationCidrBlock: v.optional(
      v.intersect([
        CIDRSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the IPv4 CIDR address block used for the destination match.',
          ),
        ),
      ]),
    ),
    DestinationPrefixListId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the ID of a prefix list used for the destination match.',
          ),
        ),
      ]),
    ),
    DestinationIpv6CidrBlock: v.optional(
      v.intersect([
        CIDRSchema,
        v.pipe(v.any(), v.description('Information about the IPv6 CIDR block destination.')),
      ]),
    ),
    VpcEndpointId: v.optional(
      v.intersect([
        ActionTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.',
          ),
        ),
      ]),
    ),
    GatewayId: v.optional(
      v.intersect([
        ActionTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the ID of an internet gateway or virtual private gateway attached to your VPC.',
          ),
        ),
      ]),
    ),
    RouteTableId: v.intersect([
      ActionTargetSchema,
      v.pipe(v.any(), v.description('Information about the ID of the route table for the route.')),
    ]),
  }),
  v.description('Information about the CreateRoute action in Amazon EC2.'),
)

export type EC2CreateRouteAction = v.InferOutput<typeof EC2CreateRouteActionSchema>

export const EC2ReplaceRouteActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of the ReplaceRoute action in Amazon EC2.')),
      ]),
    ),
    DestinationCidrBlock: v.optional(
      v.intersect([
        CIDRSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the IPv4 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
          ),
        ),
      ]),
    ),
    DestinationPrefixListId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('Information about the ID of the prefix list for the route.'),
        ),
      ]),
    ),
    DestinationIpv6CidrBlock: v.optional(
      v.intersect([
        CIDRSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the IPv6 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
          ),
        ),
      ]),
    ),
    GatewayId: v.optional(
      v.intersect([
        ActionTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the ID of an internet gateway or virtual private gateway.',
          ),
        ),
      ]),
    ),
    RouteTableId: v.intersect([
      ActionTargetSchema,
      v.pipe(v.any(), v.description('Information about the ID of the route table.')),
    ]),
  }),
  v.description('Information about the ReplaceRoute action in Amazon EC2.'),
)

export type EC2ReplaceRouteAction = v.InferOutput<typeof EC2ReplaceRouteActionSchema>

export const EC2DeleteRouteActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of the DeleteRoute action.')),
      ]),
    ),
    DestinationCidrBlock: v.optional(
      v.intersect([
        CIDRSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the IPv4 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
          ),
        ),
      ]),
    ),
    DestinationPrefixListId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('Information about the ID of the prefix list for the route.'),
        ),
      ]),
    ),
    DestinationIpv6CidrBlock: v.optional(
      v.intersect([
        CIDRSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the IPv6 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
          ),
        ),
      ]),
    ),
    RouteTableId: v.intersect([
      ActionTargetSchema,
      v.pipe(v.any(), v.description('Information about the ID of the route table.')),
    ]),
  }),
  v.description('Information about the DeleteRoute action in Amazon EC2.'),
)

export type EC2DeleteRouteAction = v.InferOutput<typeof EC2DeleteRouteActionSchema>

export const EC2CopyRouteTableActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the copied EC2 route table that is associated with the remediation action.',
          ),
        ),
      ]),
    ),
    VpcId: v.intersect([
      ActionTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'The VPC ID of the copied EC2 route table that is associated with the remediation action.',
        ),
      ),
    ]),
    RouteTableId: v.intersect([
      ActionTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the copied EC2 route table that is associated with the remediation action.',
        ),
      ),
    ]),
  }),
  v.description('An action that copies the EC2 route table for use in remediation.'),
)

export type EC2CopyRouteTableAction = v.InferOutput<typeof EC2CopyRouteTableActionSchema>

export const EC2ReplaceRouteTableAssociationActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('A description of the ReplaceRouteTableAssociation action in Amazon EC2.'),
        ),
      ]),
    ),
    AssociationId: v.intersect([
      ActionTargetSchema,
      v.pipe(v.any(), v.description('Information about the association ID.')),
    ]),
    RouteTableId: v.intersect([
      ActionTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the ID of the new route table to associate with the subnet.',
        ),
      ),
    ]),
  }),
  v.description('Information about the ReplaceRouteTableAssociation action in Amazon EC2.'),
)

export type EC2ReplaceRouteTableAssociationAction = v.InferOutput<
  typeof EC2ReplaceRouteTableAssociationActionSchema
>

export const EC2AssociateRouteTableActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the EC2 route table that is associated with the remediation action.',
          ),
        ),
      ]),
    ),
    RouteTableId: v.intersect([
      ActionTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the EC2 route table that is associated with the remediation action.',
        ),
      ),
    ]),
    SubnetId: v.optional(
      v.intersect([
        ActionTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the subnet for the EC2 route table that is associated with the remediation action.',
          ),
        ),
      ]),
    ),
    GatewayId: v.optional(
      v.intersect([
        ActionTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the gateway to be used with the EC2 route table that is associated with the remediation action.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The action of associating an EC2 resource, such as a subnet or internet gateway, with a route table.',
  ),
)

export type EC2AssociateRouteTableAction = v.InferOutput<typeof EC2AssociateRouteTableActionSchema>

export const EC2CreateRouteTableActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of the CreateRouteTable action.')),
      ]),
    ),
    VpcId: v.intersect([
      ActionTargetSchema,
      v.pipe(v.any(), v.description('Information about the ID of a VPC.')),
    ]),
  }),
  v.description('Information about the CreateRouteTable action in Amazon EC2.'),
)

export type EC2CreateRouteTableAction = v.InferOutput<typeof EC2CreateRouteTableActionSchema>

export const FMSPolicyUpdateFirewallCreationConfigActionSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('Describes the remedial action.')),
      ]),
      FirewallCreationConfig: v.intersect([
        ManagedServiceDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>FirewallCreationConfig</code> that you can copy into your current policy\'s <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_SecurityServicePolicyData.html">SecurityServiceData</a> in order to remedy scope violations.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Contains information about the actions that you can take to remediate scope violations caused by your policy's <code>FirewallCreationConfig</code>. <code>FirewallCreationConfig</code> is an optional configuration that you can use to choose which Availability Zones Firewall Manager creates Network Firewall endpoints in.",
  ),
)

export type FMSPolicyUpdateFirewallCreationConfigAction = v.InferOutput<
  typeof FMSPolicyUpdateFirewallCreationConfigActionSchema
>

export const RemediationActionSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of a remediation action.')),
      ]),
      EC2CreateRouteAction: v.intersect([
        EC2CreateRouteActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the CreateRoute action in the Amazon EC2 API.'),
        ),
      ]),
      EC2ReplaceRouteAction: v.intersect([
        EC2ReplaceRouteActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the ReplaceRoute action in the Amazon EC2 API.'),
        ),
      ]),
      EC2DeleteRouteAction: v.intersect([
        EC2DeleteRouteActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the DeleteRoute action in the Amazon EC2 API.'),
        ),
      ]),
      EC2CopyRouteTableAction: v.intersect([
        EC2CopyRouteTableActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the CopyRouteTable action in the Amazon EC2 API.'),
        ),
      ]),
      EC2ReplaceRouteTableAssociationAction: v.intersect([
        EC2ReplaceRouteTableAssociationActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the ReplaceRouteTableAssociation action in the Amazon EC2 API.',
          ),
        ),
      ]),
      EC2AssociateRouteTableAction: v.intersect([
        EC2AssociateRouteTableActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the AssociateRouteTable action in the Amazon EC2 API.'),
        ),
      ]),
      EC2CreateRouteTableAction: v.intersect([
        EC2CreateRouteTableActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the CreateRouteTable action in the Amazon EC2 API.'),
        ),
      ]),
      FMSPolicyUpdateFirewallCreationConfigAction: v.intersect([
        FMSPolicyUpdateFirewallCreationConfigActionSchema,
        v.pipe(
          v.any(),
          v.description('The remedial action to take when updating a firewall configuration.'),
        ),
      ]),
    }),
  ),
  v.description('Information about an individual action you can take to remediate a violation.'),
)

export type RemediationAction = v.InferOutput<typeof RemediationActionSchema>

export const RemediationActionWithOrderSchema = v.pipe(
  v.partial(
    v.object({
      RemediationAction: v.intersect([
        RemediationActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about an action you can take to remediate a violation.'),
        ),
      ]),
      Order: v.intersect([
        BasicIntegerSchema,
        v.pipe(v.any(), v.description('The order of the remediation actions in the list.')),
      ]),
    }),
  ),
  v.description('An ordered list of actions you can take to remediate a violation.'),
)

export type RemediationActionWithOrder = v.InferOutput<typeof RemediationActionWithOrderSchema>

export const OrderedRemediationActionsSchema = v.array(RemediationActionWithOrderSchema)

export type OrderedRemediationActions = v.InferOutput<typeof OrderedRemediationActionsSchema>

export const PossibleRemediationActionSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of the list of remediation actions.')),
      ]),
    ),
    OrderedRemediationActions: v.intersect([
      OrderedRemediationActionsSchema,
      v.pipe(v.any(), v.description('The ordered list of remediation actions.')),
    ]),
    IsDefaultAction: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Information about whether an action is taken by default.')),
      ]),
    ),
  }),
  v.description('A list of remediation actions.'),
)

export type PossibleRemediationAction = v.InferOutput<typeof PossibleRemediationActionSchema>

export const PossibleRemediationActionListSchema = v.array(PossibleRemediationActionSchema)

export type PossibleRemediationActionList = v.InferOutput<
  typeof PossibleRemediationActionListSchema
>

export const PossibleRemediationActionsSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('A description of the possible remediation actions list.')),
      ]),
      Actions: v.intersect([
        PossibleRemediationActionListSchema,
        v.pipe(v.any(), v.description('Information about the actions.')),
      ]),
    }),
  ),
  v.description(
    'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
  ),
)

export type PossibleRemediationActions = v.InferOutput<typeof PossibleRemediationActionsSchema>

export const FirewallSubnetIsOutOfScopeViolationSchema = v.pipe(
  v.partial(
    v.object({
      FirewallSubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the firewall subnet that violates the policy scope.'),
        ),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The VPC ID of the firewall subnet that violates the policy scope.'),
        ),
      ]),
      SubnetAvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zone of the firewall subnet that violates the policy scope.',
          ),
        ),
      ]),
      SubnetAvailabilityZoneId: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zone ID of the firewall subnet that violates the policy scope.',
          ),
        ),
      ]),
      VpcEndpointId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC endpoint ID of the firewall subnet that violates the policy scope.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains details about the firewall subnet that violates the policy scope.'),
)

export type FirewallSubnetIsOutOfScopeViolation = v.InferOutput<
  typeof FirewallSubnetIsOutOfScopeViolationSchema
>

export const RouteHasOutOfScopeEndpointViolationSchema = v.pipe(
  v.partial(
    v.object({
      SubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the subnet associated with the route that violates the policy scope.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The VPC ID of the route that violates the policy scope.')),
      ]),
      RouteTableId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the route table.')),
      ]),
      ViolatingRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The list of routes that violate the route table.')),
      ]),
      SubnetAvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description("The subnet's Availability Zone.")),
      ]),
      SubnetAvailabilityZoneId: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description("The ID of the subnet's Availability Zone.")),
      ]),
      CurrentFirewallSubnetRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The route table associated with the current firewall subnet.'),
        ),
      ]),
      FirewallSubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the firewall subnet.')),
      ]),
      FirewallSubnetRoutes: v.intersect([
        RoutesSchema,
        v.pipe(v.any(), v.description('The list of firewall subnet routes.')),
      ]),
      InternetGatewayId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the Internet Gateway.')),
      ]),
      CurrentInternetGatewayRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The current route table associated with the Internet Gateway.'),
        ),
      ]),
      InternetGatewayRoutes: v.intersect([
        RoutesSchema,
        v.pipe(
          v.any(),
          v.description('The routes in the route table associated with the Internet Gateway.'),
        ),
      ]),
    }),
  ),
  v.description('Contains details about the route endpoint that violates the policy scope.'),
)

export type RouteHasOutOfScopeEndpointViolation = v.InferOutput<
  typeof RouteHasOutOfScopeEndpointViolationSchema
>

export const ThirdPartyFirewallMissingFirewallViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(
          v.any(),
          v.description("The ID of the third-party firewall that's causing the violation."),
        ),
      ]),
      VPC: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The resource ID of the VPC associated with a third-party firewall.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Availability Zone of the third-party firewall that's causing the violation.",
          ),
        ),
      ]),
      TargetViolationReason: v.intersect([
        TargetViolationReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason the resource is causing this violation, if a reason is available.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The violation details about a third-party firewall's subnet that doesn't have a Firewall Manager managed firewall in its VPC.",
  ),
)

export type ThirdPartyFirewallMissingFirewallViolation = v.InferOutput<
  typeof ThirdPartyFirewallMissingFirewallViolationSchema
>

export const ThirdPartyFirewallMissingSubnetViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the third-party firewall or VPC resource that's causing the violation.",
          ),
        ),
      ]),
      VPC: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID of the VPC associated with a subnet that's causing the violation.",
          ),
        ),
      ]),
      AvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description("The Availability Zone of a subnet that's causing the violation."),
        ),
      ]),
      TargetViolationReason: v.intersect([
        TargetViolationReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason the resource is causing the violation, if a reason is available.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The violation details for a third-party firewall for an Availability Zone that's missing the Firewall Manager managed subnet.",
  ),
)

export type ThirdPartyFirewallMissingSubnetViolation = v.InferOutput<
  typeof ThirdPartyFirewallMissingSubnetViolationSchema
>

export const ThirdPartyFirewallMissingExpectedRouteTableViolationSchema = v.pipe(
  v.partial(
    v.object({
      ViolationTarget: v.intersect([
        ViolationTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the third-party firewall or VPC resource that's causing the violation.",
          ),
        ),
      ]),
      VPC: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID of the VPC associated with a fireawll subnet that's causing the violation.",
          ),
        ),
      ]),
      AvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Availability Zone of the firewall subnet that's causing the violation.",
          ),
        ),
      ]),
      CurrentRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID of the current route table that's associated with the subnet, if one is available.",
          ),
        ),
      ]),
      ExpectedRouteTable: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource ID of the route table that should be associated with the subnet.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The violation details for a third-party firewall that's not associated with an Firewall Manager managed route table.",
  ),
)

export type ThirdPartyFirewallMissingExpectedRouteTableViolation = v.InferOutput<
  typeof ThirdPartyFirewallMissingExpectedRouteTableViolationSchema
>

export const FirewallSubnetMissingVPCEndpointViolationSchema = v.pipe(
  v.partial(
    v.object({
      FirewallSubnetId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the firewall that this VPC endpoint is associated with.'),
        ),
      ]),
      VpcId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The resource ID of the VPC associated with the deleted VPC subnet.'),
        ),
      ]),
      SubnetAvailabilityZone: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Availability Zone of the deleted VPC subnet.'),
        ),
      ]),
      SubnetAvailabilityZoneId: v.intersect([
        LengthBoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Availability Zone of the deleted VPC subnet.'),
        ),
      ]),
    }),
  ),
  v.description(
    "The violation details for a firewall subnet's VPC endpoint that's deleted or missing.",
  ),
)

export type FirewallSubnetMissingVPCEndpointViolation = v.InferOutput<
  typeof FirewallSubnetMissingVPCEndpointViolationSchema
>

export const ResourceViolationSchema = v.pipe(
  v.partial(
    v.object({
      AwsVPCSecurityGroupViolation: v.intersect([
        AwsVPCSecurityGroupViolationSchema,
        v.pipe(v.any(), v.description('Violation detail for security groups.')),
      ]),
      AwsEc2NetworkInterfaceViolation: v.intersect([
        AwsEc2NetworkInterfaceViolationSchema,
        v.pipe(v.any(), v.description('Violation detail for a network interface.')),
      ]),
      AwsEc2InstanceViolation: v.intersect([
        AwsEc2InstanceViolationSchema,
        v.pipe(v.any(), v.description('Violation detail for an EC2 instance.')),
      ]),
      NetworkFirewallMissingFirewallViolation: v.intersect([
        NetworkFirewallMissingFirewallViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Violation detail for an Network Firewall policy that indicates that a subnet has no Firewall Manager managed firewall in its VPC. ',
          ),
        ),
      ]),
      NetworkFirewallMissingSubnetViolation: v.intersect([
        NetworkFirewallMissingSubnetViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Violation detail for an Network Firewall policy that indicates that an Availability Zone is missing the expected Firewall Manager managed subnet.',
          ),
        ),
      ]),
      NetworkFirewallMissingExpectedRTViolation: v.intersect([
        NetworkFirewallMissingExpectedRTViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Violation detail for an Network Firewall policy that indicates that a subnet is not associated with the expected Firewall Manager managed route table. ',
          ),
        ),
      ]),
      NetworkFirewallPolicyModifiedViolation: v.intersect([
        NetworkFirewallPolicyModifiedViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Violation detail for an Network Firewall policy that indicates that a firewall policy in an individual account has been modified in a way that makes it noncompliant. For example, the individual account owner might have deleted a rule group, changed the priority of a stateless rule group, or changed a policy default action.',
          ),
        ),
      ]),
      NetworkFirewallInternetTrafficNotInspectedViolation: v.intersect([
        NetworkFirewallInternetTrafficNotInspectedViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Violation detail for the subnet for which internet traffic hasn't been inspected.",
          ),
        ),
      ]),
      NetworkFirewallInvalidRouteConfigurationViolation: v.intersect([
        NetworkFirewallInvalidRouteConfigurationViolationSchema,
        v.pipe(v.any(), v.description('The route configuration is invalid.')),
      ]),
      NetworkFirewallBlackHoleRouteDetectedViolation:
        NetworkFirewallBlackHoleRouteDetectedViolationSchema,
      NetworkFirewallUnexpectedFirewallRoutesViolation: v.intersect([
        NetworkFirewallUnexpectedFirewallRoutesViolationSchema,
        v.pipe(v.any(), v.description("There's an unexpected firewall route.")),
      ]),
      NetworkFirewallUnexpectedGatewayRoutesViolation: v.intersect([
        NetworkFirewallUnexpectedGatewayRoutesViolationSchema,
        v.pipe(v.any(), v.description("There's an unexpected gateway route.")),
      ]),
      NetworkFirewallMissingExpectedRoutesViolation: v.intersect([
        NetworkFirewallMissingExpectedRoutesViolationSchema,
        v.pipe(v.any(), v.description('Expected routes are missing from Network Firewall.')),
      ]),
      DnsRuleGroupPriorityConflictViolation: v.intersect([
        DnsRuleGroupPriorityConflictViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
          ),
        ),
      ]),
      DnsDuplicateRuleGroupViolation: v.intersect([
        DnsDuplicateRuleGroupViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
          ),
        ),
      ]),
      DnsRuleGroupLimitExceededViolation: v.intersect([
        DnsRuleGroupLimitExceededViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Violation detail for a DNS Firewall policy that indicates that the VPC reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed. ',
          ),
        ),
      ]),
      PossibleRemediationActions: v.intersect([
        PossibleRemediationActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
          ),
        ),
      ]),
      FirewallSubnetIsOutOfScopeViolation: v.intersect([
        FirewallSubnetIsOutOfScopeViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains details about the firewall subnet that violates the policy scope.',
          ),
        ),
      ]),
      RouteHasOutOfScopeEndpointViolation: v.intersect([
        RouteHasOutOfScopeEndpointViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains details about the route endpoint that violates the policy scope.',
          ),
        ),
      ]),
      ThirdPartyFirewallMissingFirewallViolation: v.intersect([
        ThirdPartyFirewallMissingFirewallViolationSchema,
        v.pipe(
          v.any(),
          v.description("The violation details for a third-party firewall that's been deleted."),
        ),
      ]),
      ThirdPartyFirewallMissingSubnetViolation: v.intersect([
        ThirdPartyFirewallMissingSubnetViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The violation details for a third-party firewall's subnet that's been deleted.",
          ),
        ),
      ]),
      ThirdPartyFirewallMissingExpectedRouteTableViolation: v.intersect([
        ThirdPartyFirewallMissingExpectedRouteTableViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The violation details for a third-party firewall that has the Firewall Manager managed route table that was associated with the third-party firewall has been deleted.',
          ),
        ),
      ]),
      FirewallSubnetMissingVPCEndpointViolation: v.intersect([
        FirewallSubnetMissingVPCEndpointViolationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The violation details for a third-party firewall's VPC endpoint subnet that was deleted.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Violation detail based on resource type.'),
)

export type ResourceViolation = v.InferOutput<typeof ResourceViolationSchema>

export const ResourceViolationsSchema = v.array(ResourceViolationSchema)

export type ResourceViolations = v.InferOutput<typeof ResourceViolationsSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A collection of key:value pairs associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ViolationDetailSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Firewall Manager policy that the violation details were requested for.',
        ),
      ),
    ]),
    MemberAccount: v.intersect([
      AWSAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account that the violation details were requested for.',
        ),
      ),
    ]),
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The resource ID that the violation details were requested for.'),
      ),
    ]),
    ResourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description('The resource type that the violation details were requested for.'),
      ),
    ]),
    ResourceViolations: v.intersect([
      ResourceViolationsSchema,
      v.pipe(v.any(), v.description('List of violations for the requested resource.')),
    ]),
    ResourceTags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The <code>ResourceTag</code> objects associated with the resource.'),
        ),
      ]),
    ),
    ResourceDescription: v.optional(
      v.intersect([
        LengthBoundedStringSchema,
        v.pipe(v.any(), v.description('Brief description for the requested resource.')),
      ]),
    ),
  }),
  v.description(
    'Violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.',
  ),
)

export type ViolationDetail = v.InferOutput<typeof ViolationDetailSchema>

export const GetViolationDetailsResponseSchema = v.partial(
  v.object({
    ViolationDetail: v.intersect([
      ViolationDetailSchema,
      v.pipe(v.any(), v.description('Violation detail for a resource.')),
    ]),
  }),
)

export type GetViolationDetailsResponse = v.InferOutput<typeof GetViolationDetailsResponseSchema>

export const GetViolationDetailsRequestSchema = v.object({
  PolicyId: v.intersect([
    PolicyIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Firewall Manager policy that you want the details for. This currently only supports security group content audit policies.',
      ),
    ),
  ]),
  MemberAccount: v.intersect([
    AWSAccountIdSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Web Services account ID that you want the details for.'),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The ID of the resource that has violations.')),
  ]),
  ResourceType: v.intersect([
    ResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. Supported resource types are: <code>AWS::EC2::Instance</code>, <code>AWS::EC2::NetworkInterface</code>, <code>AWS::EC2::SecurityGroup</code>, <code>AWS::NetworkFirewall::FirewallPolicy</code>, and <code>AWS::EC2::Subnet</code>. ',
      ),
    ),
  ]),
})

export type GetViolationDetailsRequest = v.InferOutput<typeof GetViolationDetailsRequestSchema>

export const AdminAccountSummarySchema = v.pipe(
  v.partial(
    v.object({
      AdminAccount: v.intersect([
        AWSAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Web Services account ID of the Firewall Manager administrator's account.",
          ),
        ),
      ]),
      DefaultAdmin: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that indicates if the administrator is the default administrator. If true, then this is the default administrator account. The default administrator can manage third-party firewalls and has full administrative scope. There is only one default administrator account per organization. For information about Firewall Manager default administrator accounts, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
          ),
        ),
      ]),
      Status: v.intersect([
        OrganizationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains high level information about the Firewall Manager administrator account.',
  ),
)

export type AdminAccountSummary = v.InferOutput<typeof AdminAccountSummarySchema>

export const AdminAccountSummaryListSchema = v.array(AdminAccountSummarySchema)

export type AdminAccountSummaryList = v.InferOutput<typeof AdminAccountSummaryListSchema>

export const ListAdminAccountsForOrganizationResponseSchema = v.partial(
  v.object({
    AdminAccounts: v.intersect([
      AdminAccountSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Firewall Manager administrator accounts within the organization that were onboarded as administrators by <a>AssociateAdminAccount</a> or <a>PutAdminAccount</a>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  }),
)

export type ListAdminAccountsForOrganizationResponse = v.InferOutput<
  typeof ListAdminAccountsForOrganizationResponseSchema
>

export const ListAdminAccountsForOrganizationRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListAdminAccountsForOrganizationRequest = v.InferOutput<
  typeof ListAdminAccountsForOrganizationRequestSchema
>

export const ListAdminsManagingAccountResponseSchema = v.partial(
  v.object({
    AdminAccounts: v.intersect([
      AccountIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of accounts who manage member accounts within their <a>AdminScope</a>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  }),
)

export type ListAdminsManagingAccountResponse = v.InferOutput<
  typeof ListAdminsManagingAccountResponseSchema
>

export const ListAdminsManagingAccountRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListAdminsManagingAccountRequest = v.InferOutput<
  typeof ListAdminsManagingAccountRequestSchema
>

export const AppsListDataSummarySchema = v.pipe(
  v.partial(
    v.object({
      ListArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the applications list.')),
      ]),
      ListId: v.intersect([
        ListIdSchema,
        v.pipe(v.any(), v.description('The ID of the applications list.')),
      ]),
      ListName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the applications list.')),
      ]),
      AppsList: v.intersect([
        AppsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>App</code> objects in the Firewall Manager applications list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details of the Firewall Manager applications list.'),
)

export type AppsListDataSummary = v.InferOutput<typeof AppsListDataSummarySchema>

export const AppsListsDataSchema = v.array(AppsListDataSummarySchema)

export type AppsListsData = v.InferOutput<typeof AppsListsDataSchema>

export const ListAppsListsResponseSchema = v.partial(
  v.object({
    AppsLists: v.intersect([
      AppsListsDataSchema,
      v.pipe(v.any(), v.description('An array of <code>AppsListDataSummary</code> objects.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListAppsListsResponse = v.InferOutput<typeof ListAppsListsResponseSchema>

export const ListAppsListsRequestSchema = v.object({
  DefaultLists: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
        ),
      ),
    ]),
  ),
  MaxResults: v.intersect([
    PaginationMaxResultsSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
      ),
    ),
  ]),
})

export type ListAppsListsRequest = v.InferOutput<typeof ListAppsListsRequestSchema>

export const PolicyComplianceStatusTypeSchema = v.picklist(['COMPLIANT', 'NON_COMPLIANT'])

export type PolicyComplianceStatusType = v.InferOutput<typeof PolicyComplianceStatusTypeSchema>

export const ResourceCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type ResourceCount = v.InferOutput<typeof ResourceCountSchema>

export const EvaluationResultSchema = v.pipe(
  v.partial(
    v.object({
      ComplianceStatus: v.intersect([
        PolicyComplianceStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Describes an Amazon Web Services account's compliance with the Firewall Manager policy.",
          ),
        ),
      ]),
      ViolatorCount: v.intersect([
        ResourceCountSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of resources that are noncompliant with the specified policy. For WAF and Shield Advanced policies, a resource is considered noncompliant if it is not associated with the policy. For security group policies, a resource is considered noncompliant if it doesn't comply with the rules of the policy and remediation is disabled or not possible.",
          ),
        ),
      ]),
      EvaluationLimitExceeded: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that over 100 resources are noncompliant with the Firewall Manager policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Describes the compliance status for the account. An account is considered noncompliant if it includes resources that are not protected by the specified policy or that don't comply with the policy.",
  ),
)

export type EvaluationResult = v.InferOutput<typeof EvaluationResultSchema>

export const EvaluationResultsSchema = v.array(EvaluationResultSchema)

export type EvaluationResults = v.InferOutput<typeof EvaluationResultsSchema>

export const PolicyComplianceStatusSchema = v.pipe(
  v.partial(
    v.object({
      PolicyOwner: v.intersect([
        AWSAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account that created the Firewall Manager policy.',
          ),
        ),
      ]),
      PolicyId: v.intersect([
        PolicyIdSchema,
        v.pipe(v.any(), v.description('The ID of the Firewall Manager policy.')),
      ]),
      PolicyName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the Firewall Manager policy.')),
      ]),
      MemberAccount: v.intersect([
        AWSAccountIdSchema,
        v.pipe(v.any(), v.description('The member account ID.')),
      ]),
      EvaluationResults: v.intersect([
        EvaluationResultsSchema,
        v.pipe(v.any(), v.description('An array of <code>EvaluationResult</code> objects.')),
      ]),
      LastUpdated: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Timestamp of the last update to the <code>EvaluationResult</code> objects.',
          ),
        ),
      ]),
      IssueInfoMap: v.intersect([
        IssueInfoMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Indicates whether the account is compliant with the specified policy. An account is considered noncompliant if it includes resources that are not protected by the policy, for WAF and Shield Advanced policies, or that are noncompliant with the policy, for security group policies.',
  ),
)

export type PolicyComplianceStatus = v.InferOutput<typeof PolicyComplianceStatusSchema>

export const PolicyComplianceStatusListSchema = v.array(PolicyComplianceStatusSchema)

export type PolicyComplianceStatusList = v.InferOutput<typeof PolicyComplianceStatusListSchema>

export const ListComplianceStatusResponseSchema = v.partial(
  v.object({
    PolicyComplianceStatusList: v.intersect([
      PolicyComplianceStatusListSchema,
      v.pipe(v.any(), v.description('An array of <code>PolicyComplianceStatus</code> objects.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you have more <code>PolicyComplianceStatus</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicyComplianceStatus</code> objects, submit another <code>ListComplianceStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        ),
      ),
    ]),
  }),
)

export type ListComplianceStatusResponse = v.InferOutput<typeof ListComplianceStatusResponseSchema>

export const ListComplianceStatusRequestSchema = v.object({
  PolicyId: v.intersect([
    PolicyIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Firewall Manager policy that you want the details for.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> and you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicyComplianceStatus</code> objects. For the second and subsequent <code>ListComplianceStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicyComplianceStatus</code> objects.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of <code>PolicyComplianceStatus</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicyComplianceStatus</code> objects.',
        ),
      ),
    ]),
  ),
})

export type ListComplianceStatusRequest = v.InferOutput<typeof ListComplianceStatusRequestSchema>

export const DiscoveredResourceSchema = v.pipe(
  v.partial(
    v.object({
      URI: v.intersect([
        IdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The universal resource identifier (URI) of the discovered resource.'),
        ),
      ]),
      AccountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID associated with the discovered resource.',
          ),
        ),
      ]),
      Type: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the discovered resource.')),
      ]),
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the discovered resource.')),
      ]),
    }),
  ),
  v.description(
    "A resource in the organization that's available to be associated with a Firewall Manager resource set.",
  ),
)

export type DiscoveredResource = v.InferOutput<typeof DiscoveredResourceSchema>

export const DiscoveredResourceListSchema = v.array(DiscoveredResourceSchema)

export type DiscoveredResourceList = v.InferOutput<typeof DiscoveredResourceListSchema>

export const ListDiscoveredResourcesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      DiscoveredResourceListSchema,
      v.pipe(v.any(), v.description('Details of the resources that were discovered.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  }),
)

export type ListDiscoveredResourcesResponse = v.InferOutput<
  typeof ListDiscoveredResourcesResponseSchema
>

export const AWSAccountIdListSchema = v.array(AWSAccountIdSchema)

export type AWSAccountIdList = v.InferOutput<typeof AWSAccountIdListSchema>

export const ListDiscoveredResourcesRequestSchema = v.object({
  MemberAccountIds: v.intersect([
    AWSAccountIdListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account IDs to discover resources in. Only one account is supported per request. The account must be a member of your organization.',
      ),
    ),
  ]),
  ResourceType: v.intersect([
    ResourceTypeSchema,
    v.pipe(v.any(), v.description('The type of resources to discover.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  ),
})

export type ListDiscoveredResourcesRequest = v.InferOutput<
  typeof ListDiscoveredResourcesRequestSchema
>

export const MemberAccountsSchema = v.array(AWSAccountIdSchema)

export type MemberAccounts = v.InferOutput<typeof MemberAccountsSchema>

export const ListMemberAccountsResponseSchema = v.partial(
  v.object({
    MemberAccounts: v.intersect([
      MemberAccountsSchema,
      v.pipe(v.any(), v.description('An array of account IDs.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you have more member account IDs than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more IDs, submit another <code>ListMemberAccounts</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        ),
      ),
    ]),
  }),
)

export type ListMemberAccountsResponse = v.InferOutput<typeof ListMemberAccountsResponseSchema>

export const ListMemberAccountsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> and you have more account IDs than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of IDs. For the second and subsequent <code>ListMemberAccountsRequest</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of member account IDs.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of member account IDs that you want Firewall Manager to return for this request. If you have more IDs than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of member account IDs.',
        ),
      ),
    ]),
  }),
)

export type ListMemberAccountsRequest = v.InferOutput<typeof ListMemberAccountsRequestSchema>

export const PolicySummarySchema = v.pipe(
  v.partial(
    v.object({
      PolicyArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the specified policy.')),
      ]),
      PolicyId: v.intersect([
        PolicyIdSchema,
        v.pipe(v.any(), v.description('The ID of the specified policy.')),
      ]),
      PolicyName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the specified policy.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For WAF and Shield Advanced, examples include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code> and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.',
          ),
        ),
      ]),
      SecurityServiceType: v.intersect([
        SecurityServiceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy.',
          ),
        ),
      ]),
      RemediationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if the policy should be automatically applied to new resources.',
          ),
        ),
      ]),
      DeleteUnusedFMManagedResources: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
          ),
        ),
      ]),
      PolicyStatus: v.intersect([
        CustomerPolicyStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Details of the Firewall Manager policy. '),
)

export type PolicySummary = v.InferOutput<typeof PolicySummarySchema>

export const PolicySummaryListSchema = v.array(PolicySummarySchema)

export type PolicySummaryList = v.InferOutput<typeof PolicySummaryListSchema>

export const ListPoliciesResponseSchema = v.partial(
  v.object({
    PolicyList: v.intersect([
      PolicySummaryListSchema,
      v.pipe(v.any(), v.description('An array of <code>PolicySummary</code> objects.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you have more <code>PolicySummary</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicySummary</code> objects, submit another <code>ListPolicies</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        ),
      ),
    ]),
  }),
)

export type ListPoliciesResponse = v.InferOutput<typeof ListPoliciesResponseSchema>

export const ListPoliciesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> and you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicySummary</code> objects. For the second and subsequent <code>ListPolicies</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicySummary</code> objects.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of <code>PolicySummary</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicySummary</code> objects.',
        ),
      ),
    ]),
  }),
)

export type ListPoliciesRequest = v.InferOutput<typeof ListPoliciesRequestSchema>

export const ProtocolsListDataSummarySchema = v.pipe(
  v.partial(
    v.object({
      ListArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the specified protocols list.'),
        ),
      ]),
      ListId: v.intersect([
        ListIdSchema,
        v.pipe(v.any(), v.description('The ID of the specified protocols list.')),
      ]),
      ListName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the specified protocols list.')),
      ]),
      ProtocolsList: v.intersect([
        ProtocolsListSchema,
        v.pipe(
          v.any(),
          v.description('An array of protocols in the Firewall Manager protocols list.'),
        ),
      ]),
    }),
  ),
  v.description('Details of the Firewall Manager protocols list.'),
)

export type ProtocolsListDataSummary = v.InferOutput<typeof ProtocolsListDataSummarySchema>

export const ProtocolsListsDataSchema = v.array(ProtocolsListDataSummarySchema)

export type ProtocolsListsData = v.InferOutput<typeof ProtocolsListsDataSchema>

export const ListProtocolsListsResponseSchema = v.partial(
  v.object({
    ProtocolsLists: v.intersect([
      ProtocolsListsDataSchema,
      v.pipe(v.any(), v.description('An array of <code>ProtocolsListDataSummary</code> objects.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListProtocolsListsResponse = v.InferOutput<typeof ListProtocolsListsResponseSchema>

export const ListProtocolsListsRequestSchema = v.object({
  DefaultLists: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
        ),
      ),
    ]),
  ),
  MaxResults: v.intersect([
    PaginationMaxResultsSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
      ),
    ),
  ]),
})

export type ListProtocolsListsRequest = v.InferOutput<typeof ListProtocolsListsRequestSchema>

export const ResourceSchema = v.pipe(
  v.object({
    URI: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description("The resource's universal resource indicator (URI).")),
    ]),
    AccountId: v.optional(
      v.intersect([
        AWSAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID that the associated resource belongs to.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Details of a resource that is associated to an Firewall Manager resource set.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceListSchema = v.array(ResourceSchema)

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const ListResourceSetResourcesResponseSchema = v.object({
  Items: v.intersect([
    ResourceListSchema,
    v.pipe(
      v.any(),
      v.description("An array of the associated resources' uniform resource identifiers (URI)."),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  ),
})

export type ListResourceSetResourcesResponse = v.InferOutput<
  typeof ListResourceSetResourcesResponseSchema
>

export const ListResourceSetResourcesRequestSchema = v.object({
  Identifier: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the resource set, used in a request to refer to the resource set.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  ),
})

export type ListResourceSetResourcesRequest = v.InferOutput<
  typeof ListResourceSetResourcesRequestSchema
>

export const ResourceSetSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        Base62IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          ),
        ),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the resource set.')),
      ]),
      LastUpdateTime: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('The last time that the resource set was changed.')),
      ]),
      ResourceSetStatus: v.intersect([
        ResourceSetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Summarizes the resource sets used in a policy.'),
)

export type ResourceSetSummary = v.InferOutput<typeof ResourceSetSummarySchema>

export const ResourceSetSummaryListSchema = v.array(ResourceSetSummarySchema)

export type ResourceSetSummaryList = v.InferOutput<typeof ResourceSetSummaryListSchema>

export const ListResourceSetsResponseSchema = v.partial(
  v.object({
    ResourceSets: v.intersect([
      ResourceSetSummaryListSchema,
      v.pipe(v.any(), v.description('An array of <code>ResourceSetSummary</code> objects.')),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
  }),
)

export type ListResourceSetsResponse = v.InferOutput<typeof ListResourceSetsResponseSchema>

export const ListResourceSetsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      PaginationMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        ),
      ),
    ]),
  }),
)

export type ListResourceSetsRequest = v.InferOutput<typeof ListResourceSetsRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    TagList: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const FirewallPolicyIdSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type FirewallPolicyId = v.InferOutput<typeof FirewallPolicyIdSchema>

export const FirewallPolicyNameSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type FirewallPolicyName = v.InferOutput<typeof FirewallPolicyNameSchema>

export const ThirdPartyFirewallFirewallPolicySchema = v.pipe(
  v.partial(
    v.object({
      FirewallPolicyId: v.intersect([
        FirewallPolicyIdSchema,
        v.pipe(v.any(), v.description('The ID of the specified firewall policy.')),
      ]),
      FirewallPolicyName: v.intersect([
        FirewallPolicyNameSchema,
        v.pipe(v.any(), v.description('The name of the specified firewall policy.')),
      ]),
    }),
  ),
  v.description("Configures the third-party firewall's firewall policy."),
)

export type ThirdPartyFirewallFirewallPolicy = v.InferOutput<
  typeof ThirdPartyFirewallFirewallPolicySchema
>

export const ThirdPartyFirewallFirewallPoliciesSchema = v.array(
  ThirdPartyFirewallFirewallPolicySchema,
)

export type ThirdPartyFirewallFirewallPolicies = v.InferOutput<
  typeof ThirdPartyFirewallFirewallPoliciesSchema
>

export const ListThirdPartyFirewallFirewallPoliciesResponseSchema = v.partial(
  v.object({
    ThirdPartyFirewallFirewallPolicies: v.intersect([
      ThirdPartyFirewallFirewallPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>ThirdPartyFirewallFirewallPolicies</code> element for each third-party firewall policies that the specified third-party firewall vendor is associated with. Each <code>ThirdPartyFirewallFirewallPolicies</code> element contains the firewall policy name and ID.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you will use for <code>NextToken</code> in the next <code>ListThirdPartyFirewallFirewallPolicies</code> request.',
        ),
      ),
    ]),
  }),
)

export type ListThirdPartyFirewallFirewallPoliciesResponse = v.InferOutput<
  typeof ListThirdPartyFirewallFirewallPoliciesResponseSchema
>

export const ListThirdPartyFirewallFirewallPoliciesRequestSchema = v.object({
  ThirdPartyFirewall: v.intersect([
    ThirdPartyFirewallSchema,
    v.pipe(v.any(), v.description('The name of the third-party firewall vendor.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>If the previous response included a <code>NextToken</code> element, the specified third-party firewall vendor is associated with more third-party firewall policies. To get more third-party firewall policies, submit another <code>ListThirdPartyFirewallFirewallPoliciesRequest</code> request.</p> <p> For the value of <code>NextToken</code>, specify the value of <code>NextToken</code> from the previous response. If the previous response didn't include a <code>NextToken</code> element, there are no more third-party firewall policies to get. </p>",
        ),
      ),
    ]),
  ),
  MaxResults: v.intersect([
    PaginationMaxResultsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum number of third-party firewall policies that you want Firewall Manager to return. If the specified third-party firewall vendor is associated with more than <code>MaxResults</code> firewall policies, the response includes a <code>NextToken</code> element. <code>NextToken</code> contains an encrypted token that identifies the first third-party firewall policies that Firewall Manager will return if you submit another request.',
      ),
    ),
  ]),
})

export type ListThirdPartyFirewallFirewallPoliciesRequest = v.InferOutput<
  typeof ListThirdPartyFirewallFirewallPoliciesRequestSchema
>

export const PutAdminAccountRequestSchema = v.object({
  AdminAccount: v.intersect([
    AWSAccountIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services account ID to add as an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by <a>AssociateAdminAccount</a>. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>.',
      ),
    ),
  ]),
  AdminScope: v.optional(
    v.intersect([
      AdminScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configures the resources that the specified Firewall Manager administrator can manage. As a best practice, set the administrative scope according to the principles of least privilege. Only grant the administrator the specific resources or permissions that they need to perform the duties of their role.',
        ),
      ),
    ]),
  ),
})

export type PutAdminAccountRequest = v.InferOutput<typeof PutAdminAccountRequestSchema>

export const PutAppsListResponseSchema = v.partial(
  v.object({
    AppsList: v.intersect([
      AppsListDataSchema,
      v.pipe(v.any(), v.description('The details of the Firewall Manager applications list.')),
    ]),
    AppsListArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the applications list.')),
    ]),
  }),
)

export type PutAppsListResponse = v.InferOutput<typeof PutAppsListResponseSchema>

export const PutAppsListRequestSchema = v.object({
  AppsList: v.intersect([
    AppsListDataSchema,
    v.pipe(
      v.any(),
      v.description('The details of the Firewall Manager applications list to be created.'),
    ),
  ]),
  TagList: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the resource.')),
    ]),
  ),
})

export type PutAppsListRequest = v.InferOutput<typeof PutAppsListRequestSchema>

export const PutNotificationChannelRequestSchema = v.object({
  SnsTopicArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the SNS topic that collects notifications from Firewall Manager.',
      ),
    ),
  ]),
  SnsRoleName: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that allows Amazon SNS to record Firewall Manager activity. ',
      ),
    ),
  ]),
})

export type PutNotificationChannelRequest = v.InferOutput<
  typeof PutNotificationChannelRequestSchema
>

export const PutPolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      PolicySchema,
      v.pipe(v.any(), v.description('The details of the Firewall Manager policy.')),
    ]),
    PolicyArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the policy.')),
    ]),
  }),
)

export type PutPolicyResponse = v.InferOutput<typeof PutPolicyResponseSchema>

export const PutPolicyRequestSchema = v.object({
  Policy: v.intersect([
    PolicySchema,
    v.pipe(v.any(), v.description('The details of the Firewall Manager policy to be created.')),
  ]),
  TagList: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to add to the Amazon Web Services resource.')),
    ]),
  ),
})

export type PutPolicyRequest = v.InferOutput<typeof PutPolicyRequestSchema>

export const PutProtocolsListResponseSchema = v.partial(
  v.object({
    ProtocolsList: v.intersect([
      ProtocolsListDataSchema,
      v.pipe(v.any(), v.description('The details of the Firewall Manager protocols list.')),
    ]),
    ProtocolsListArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the protocols list.')),
    ]),
  }),
)

export type PutProtocolsListResponse = v.InferOutput<typeof PutProtocolsListResponseSchema>

export const PutProtocolsListRequestSchema = v.object({
  ProtocolsList: v.intersect([
    ProtocolsListDataSchema,
    v.pipe(
      v.any(),
      v.description('The details of the Firewall Manager protocols list to be created.'),
    ),
  ]),
  TagList: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the resource.')),
    ]),
  ),
})

export type PutProtocolsListRequest = v.InferOutput<typeof PutProtocolsListRequestSchema>

export const PutResourceSetResponseSchema = v.object({
  ResourceSet: v.intersect([
    ResourceSetSchema,
    v.pipe(v.any(), v.description('Details about the resource set.')),
  ]),
  ResourceSetArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource set.')),
  ]),
})

export type PutResourceSetResponse = v.InferOutput<typeof PutResourceSetResponseSchema>

export const PutResourceSetRequestSchema = v.object({
  ResourceSet: v.intersect([
    ResourceSetSchema,
    v.pipe(v.any(), v.description('Details about the resource set to be created or updated.&gt;')),
  ]),
  TagList: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Retrieves the tags associated with the specified resource set. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
        ),
      ),
    ]),
  ),
})

export type PutResourceSetRequest = v.InferOutput<typeof PutResourceSetRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      ),
    ),
  ]),
  TagList: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags to add to the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The keys of the tags to remove from the resource. ')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const CustomerPolicyScopeIdTypeSchema = v.picklist(['ACCOUNT', 'ORG_UNIT'])

export type CustomerPolicyScopeIdType = v.InferOutput<typeof CustomerPolicyScopeIdTypeSchema>

export const DependentServiceNameSchema = v.picklist([
  'AWSCONFIG',
  'AWSWAF',
  'AWSSHIELD_ADVANCED',
  'AWSVPC',
])

export type DependentServiceName = v.InferOutput<typeof DependentServiceNameSchema>

export const PreviousListVersionSchema = v.pipe(
  v.string(),
  v.regex(/^\d{1,2}$/),
  v.minCodePoints(1),
  v.maxCodePoints(2),
)

export type PreviousListVersion = v.InferOutput<typeof PreviousListVersionSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSFMS20180101AssociateAdminAccountHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.AssociateAdminAccount'),
  }),
  json: AssociateAdminAccountRequestSchema,
})

export const postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.AssociateThirdPartyFirewall'),
  }),
  json: AssociateThirdPartyFirewallRequestSchema,
  response: AssociateThirdPartyFirewallResponseSchema,
})

export const postXAmzTargetAWSFMS20180101BatchAssociateResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.BatchAssociateResource'),
  }),
  json: BatchAssociateResourceRequestSchema,
  response: BatchAssociateResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101BatchDisassociateResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.BatchDisassociateResource'),
  }),
  json: BatchDisassociateResourceRequestSchema,
  response: BatchDisassociateResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteAppsListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.DeleteAppsList'),
  }),
  json: DeleteAppsListRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteNotificationChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.DeleteNotificationChannel'),
  }),
  json: DeleteNotificationChannelRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeletePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.DeletePolicy'),
  }),
  json: DeletePolicyRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteProtocolsListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.DeleteProtocolsList'),
  }),
  json: DeleteProtocolsListRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteResourceSetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.DeleteResourceSet'),
  }),
  json: DeleteResourceSetRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DisassociateAdminAccountHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.DisassociateAdminAccount'),
  }),
  json: DisassociateAdminAccountRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.DisassociateThirdPartyFirewall'),
  }),
  json: DisassociateThirdPartyFirewallRequestSchema,
  response: DisassociateThirdPartyFirewallResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetAdminAccountHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetAdminAccount'),
  }),
  json: GetAdminAccountRequestSchema,
  response: GetAdminAccountResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetAdminScopeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetAdminScope'),
  }),
  json: GetAdminScopeRequestSchema,
  response: GetAdminScopeResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetAppsListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetAppsList'),
  }),
  json: GetAppsListRequestSchema,
  response: GetAppsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetComplianceDetailHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetComplianceDetail'),
  }),
  json: GetComplianceDetailRequestSchema,
  response: GetComplianceDetailResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetNotificationChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetNotificationChannel'),
  }),
  json: GetNotificationChannelRequestSchema,
  response: GetNotificationChannelResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetPolicy'),
  }),
  json: GetPolicyRequestSchema,
  response: GetPolicyResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetProtectionStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetProtectionStatus'),
  }),
  json: GetProtectionStatusRequestSchema,
  response: GetProtectionStatusResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetProtocolsListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetProtocolsList'),
  }),
  json: GetProtocolsListRequestSchema,
  response: GetProtocolsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetResourceSetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetResourceSet'),
  }),
  json: GetResourceSetRequestSchema,
  response: GetResourceSetResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'),
    }),
    json: GetThirdPartyFirewallAssociationStatusRequestSchema,
    response: GetThirdPartyFirewallAssociationStatusResponseSchema,
  })

export const postXAmzTargetAWSFMS20180101GetViolationDetailsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.GetViolationDetails'),
  }),
  json: GetViolationDetailsRequestSchema,
  response: GetViolationDetailsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListAdminAccountsForOrganization'),
  }),
  json: ListAdminAccountsForOrganizationRequestSchema,
  response: ListAdminAccountsForOrganizationResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListAdminsManagingAccountHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListAdminsManagingAccount'),
  }),
  json: ListAdminsManagingAccountRequestSchema,
  response: ListAdminsManagingAccountResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListAppsListsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListAppsLists'),
  }),
  json: ListAppsListsRequestSchema,
  response: ListAppsListsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListComplianceStatusHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListComplianceStatus'),
  }),
  json: ListComplianceStatusRequestSchema,
  response: ListComplianceStatusResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListDiscoveredResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListDiscoveredResources'),
  }),
  json: ListDiscoveredResourcesRequestSchema,
  response: ListDiscoveredResourcesResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListMemberAccountsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListMemberAccounts'),
  }),
  json: ListMemberAccountsRequestSchema,
  response: ListMemberAccountsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListPoliciesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListPolicies'),
  }),
  json: ListPoliciesRequestSchema,
  response: ListPoliciesResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListProtocolsListsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListProtocolsLists'),
  }),
  json: ListProtocolsListsRequestSchema,
  response: ListProtocolsListsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListResourceSetResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListResourceSetResources'),
  }),
  json: ListResourceSetResourcesRequestSchema,
  response: ListResourceSetResourcesResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListResourceSetsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListResourceSets'),
  }),
  json: ListResourceSetsRequestSchema,
  response: ListResourceSetsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies'),
    }),
    json: ListThirdPartyFirewallFirewallPoliciesRequestSchema,
    response: ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  })

export const postXAmzTargetAWSFMS20180101PutAdminAccountHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.PutAdminAccount'),
  }),
  json: PutAdminAccountRequestSchema,
})

export const postXAmzTargetAWSFMS20180101PutAppsListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.PutAppsList'),
  }),
  json: PutAppsListRequestSchema,
  response: PutAppsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101PutNotificationChannelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.PutNotificationChannel'),
  }),
  json: PutNotificationChannelRequestSchema,
})

export const postXAmzTargetAWSFMS20180101PutPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.PutPolicy'),
  }),
  json: PutPolicyRequestSchema,
  response: PutPolicyResponseSchema,
})

export const postXAmzTargetAWSFMS20180101PutProtocolsListHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.PutProtocolsList'),
  }),
  json: PutProtocolsListRequestSchema,
  response: PutProtocolsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101PutResourceSetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.PutResourceSet'),
  }),
  json: PutResourceSetRequestSchema,
  response: PutResourceSetResponseSchema,
})

export const postXAmzTargetAWSFMS20180101TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSFMS_20180101.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})
