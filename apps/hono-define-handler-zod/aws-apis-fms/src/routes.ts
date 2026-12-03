import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AWSAccountIdSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(1)
  .max(1024)

export type AWSAccountId = z.infer<typeof AWSAccountIdSchema>

export const AssociateAdminAccountRequestSchema = z.object({
  AdminAccount: z.intersection(
    AWSAccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account ID to associate with Firewall Manager as the Firewall Manager default administrator account. This account must be a member account of the organization in Organizations whose resources you want to protect. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>. ',
      }),
  ),
})

export type AssociateAdminAccountRequest = z.infer<typeof AssociateAdminAccountRequestSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ThirdPartyFirewallAssociationStatusSchema = z.enum([
  'ONBOARDING',
  'ONBOARD_COMPLETE',
  'OFFBOARDING',
  'OFFBOARD_COMPLETE',
  'NOT_EXIST',
])

export type ThirdPartyFirewallAssociationStatus = z.infer<
  typeof ThirdPartyFirewallAssociationStatusSchema
>

export const AssociateThirdPartyFirewallResponseSchema = z.object({
  ThirdPartyFirewallStatus: z
    .intersection(
      ThirdPartyFirewallAssociationStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The current status for setting a Firewall Manager policy administrator's account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type AssociateThirdPartyFirewallResponse = z.infer<
  typeof AssociateThirdPartyFirewallResponseSchema
>

export const ThirdPartyFirewallSchema = z.enum([
  'PALO_ALTO_NETWORKS_CLOUD_NGFW',
  'FORTIGATE_CLOUD_NATIVE_FIREWALL',
])

export type ThirdPartyFirewall = z.infer<typeof ThirdPartyFirewallSchema>

export const AssociateThirdPartyFirewallRequestSchema = z.object({
  ThirdPartyFirewall: z.intersection(
    ThirdPartyFirewallSchema,
    z.any().meta({ description: 'The name of the third-party firewall vendor.' }),
  ),
})

export type AssociateThirdPartyFirewallRequest = z.infer<
  typeof AssociateThirdPartyFirewallRequestSchema
>

export const IdentifierSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(2048)

export type Identifier = z.infer<typeof IdentifierSchema>

export const FailedItemReasonSchema = z.enum([
  'NOT_VALID_ARN',
  'NOT_VALID_PARTITION',
  'NOT_VALID_REGION',
  'NOT_VALID_SERVICE',
  'NOT_VALID_RESOURCE_TYPE',
  'NOT_VALID_ACCOUNT_ID',
])

export type FailedItemReason = z.infer<typeof FailedItemReasonSchema>

export const FailedItemSchema = z
  .object({
    URI: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description: 'The univeral resource indicator (URI) of the resource that failed.',
          }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        FailedItemReasonSchema,
        z
          .any()
          .meta({ description: "The reason the resource's association could not be updated." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Details of a resource that failed when trying to update it's association to a resource set.",
  })

export type FailedItem = z.infer<typeof FailedItemSchema>

export const FailedItemListSchema = z.array(FailedItemSchema)

export type FailedItemList = z.infer<typeof FailedItemListSchema>

export const BatchAssociateResourceResponseSchema = z.object({
  ResourceSetIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
  ),
  FailedItems: z.intersection(
    FailedItemListSchema,
    z.any().meta({ description: 'The resources that failed to associate to the resource set.' }),
  ),
})

export type BatchAssociateResourceResponse = z.infer<typeof BatchAssociateResourceResponseSchema>

export const IdentifierListSchema = z.array(IdentifierSchema)

export type IdentifierList = z.infer<typeof IdentifierListSchema>

export const BatchAssociateResourceRequestSchema = z.object({
  ResourceSetIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
  ),
  Items: z.intersection(
    IdentifierListSchema,
    z
      .any()
      .meta({
        description:
          'The uniform resource identifiers (URIs) of resources that should be associated to the resource set. The URIs must be Amazon Resource Names (ARNs).',
      }),
  ),
})

export type BatchAssociateResourceRequest = z.infer<typeof BatchAssociateResourceRequestSchema>

export const BatchDisassociateResourceResponseSchema = z.object({
  ResourceSetIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
  ),
  FailedItems: z.intersection(
    FailedItemListSchema,
    z
      .any()
      .meta({ description: 'The resources that failed to disassociate from the resource set.' }),
  ),
})

export type BatchDisassociateResourceResponse = z.infer<
  typeof BatchDisassociateResourceResponseSchema
>

export const BatchDisassociateResourceRequestSchema = z.object({
  ResourceSetIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
  ),
  Items: z.intersection(
    IdentifierListSchema,
    z
      .any()
      .meta({
        description:
          'The uniform resource identifiers (URI) of resources that should be disassociated from the resource set. The URIs must be Amazon Resource Names (ARNs).',
      }),
  ),
})

export type BatchDisassociateResourceRequest = z.infer<
  typeof BatchDisassociateResourceRequestSchema
>

export const ListIdSchema = z
  .string()
  .regex(/^[a-z0-9A-Z-]{36}$/)
  .length(36)

export type ListId = z.infer<typeof ListIdSchema>

export const DeleteAppsListRequestSchema = z.object({
  ListId: z.intersection(
    ListIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the applications list that you want to delete. You can retrieve this ID from <code>PutAppsList</code>, <code>ListAppsLists</code>, and <code>GetAppsList</code>.',
      }),
  ),
})

export type DeleteAppsListRequest = z.infer<typeof DeleteAppsListRequestSchema>

export const DeleteNotificationChannelRequestSchema = z.object({})

export type DeleteNotificationChannelRequest = z.infer<
  typeof DeleteNotificationChannelRequestSchema
>

export const PolicyIdSchema = z
  .string()
  .regex(/^[a-z0-9A-Z-]{36}$/)
  .length(36)

export type PolicyId = z.infer<typeof PolicyIdSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DeletePolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the policy that you want to delete. You can retrieve this ID from <code>PutPolicy</code> and <code>ListPolicies</code>.',
      }),
  ),
  DeleteAllPolicyResources: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>If <code>True</code>, the request performs cleanup according to the policy type. </p> <p>For WAF and Shield Advanced policies, the cleanup does the following:</p> <ul> <li> <p>Deletes rule groups created by Firewall Manager</p> </li> <li> <p>Removes web ACLs from in-scope resources</p> </li> <li> <p>Deletes web ACLs that contain no rules or rule groups</p> </li> </ul> <p>For security group policies, the cleanup does the following for each security group in the policy:</p> <ul> <li> <p>Disassociates the security group from in-scope resources </p> </li> <li> <p>Deletes the security group if it was created through Firewall Manager and if it's no longer associated with any resources through another policy</p> </li> </ul> <p>After the cleanup, in-scope resources are no longer protected by web ACLs in this policy. Protection of out-of-scope resources remains unchanged. Scope is determined by tags that you create and accounts that you associate with the policy. When creating the policy, if you specify that only resources in specific accounts or with specific tags are in scope of the policy, those accounts and resources are handled by the policy. All others are out of scope. If you don't specify tags or accounts, all resources are in scope. </p>",
        }),
    )
    .exactOptional(),
})

export type DeletePolicyRequest = z.infer<typeof DeletePolicyRequestSchema>

export const DeleteProtocolsListRequestSchema = z.object({
  ListId: z.intersection(
    ListIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the protocols list that you want to delete. You can retrieve this ID from <code>PutProtocolsList</code>, <code>ListProtocolsLists</code>, and <code>GetProtocolsLost</code>.',
      }),
  ),
})

export type DeleteProtocolsListRequest = z.infer<typeof DeleteProtocolsListRequestSchema>

export const Base62IdSchema = z
  .string()
  .regex(/^[a-z0-9A-Z]{22}$/)
  .length(22)

export type Base62Id = z.infer<typeof Base62IdSchema>

export const DeleteResourceSetRequestSchema = z.object({
  Identifier: z.intersection(
    Base62IdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
  ),
})

export type DeleteResourceSetRequest = z.infer<typeof DeleteResourceSetRequestSchema>

export const DisassociateAdminAccountRequestSchema = z.object({})

export type DisassociateAdminAccountRequest = z.infer<typeof DisassociateAdminAccountRequestSchema>

export const DisassociateThirdPartyFirewallResponseSchema = z.object({
  ThirdPartyFirewallStatus: z
    .intersection(
      ThirdPartyFirewallAssociationStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status for the disassociation of a Firewall Manager administrators account with a third-party firewall.',
        }),
    )
    .exactOptional(),
})

export type DisassociateThirdPartyFirewallResponse = z.infer<
  typeof DisassociateThirdPartyFirewallResponseSchema
>

export const DisassociateThirdPartyFirewallRequestSchema = z.object({
  ThirdPartyFirewall: z.intersection(
    ThirdPartyFirewallSchema,
    z.any().meta({ description: 'The name of the third-party firewall vendor.' }),
  ),
})

export type DisassociateThirdPartyFirewallRequest = z.infer<
  typeof DisassociateThirdPartyFirewallRequestSchema
>

export const AccountRoleStatusSchema = z.enum([
  'READY',
  'CREATING',
  'PENDING_DELETION',
  'DELETING',
  'DELETED',
])

export type AccountRoleStatus = z.infer<typeof AccountRoleStatusSchema>

export const GetAdminAccountResponseSchema = z.object({
  AdminAccount: z
    .intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description: 'The account that is set as the Firewall Manager default administrator.',
        }),
    )
    .exactOptional(),
  RoleStatus: z
    .intersection(
      AccountRoleStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the account that you set as the Firewall Manager default administrator.',
        }),
    )
    .exactOptional(),
})

export type GetAdminAccountResponse = z.infer<typeof GetAdminAccountResponseSchema>

export const GetAdminAccountRequestSchema = z.object({})

export type GetAdminAccountRequest = z.infer<typeof GetAdminAccountRequestSchema>

export const AccountIdListSchema = z.array(AWSAccountIdSchema)

export type AccountIdList = z.infer<typeof AccountIdListSchema>

export const AccountScopeSchema = z
  .object({
    Accounts: z
      .intersection(
        AccountIdListSchema,
        z
          .any()
          .meta({
            description:
              'The list of accounts within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>ExcludeSpecifiedAccounts</code>. If <code>ExcludeSpecifiedAccounts</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all members of the organization except for the accounts in this list. If <code>ExcludeSpecifiedAccounts</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the accounts in this list.',
          }),
      )
      .exactOptional(),
    AllAccountsEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that indicates if the administrator can apply policies to all accounts within an organization. If true, the administrator can apply policies to all accounts within the organization. You can either enable management of all accounts through this operation, or you can specify a list of accounts to manage in <code>AccountScope$Accounts</code>. You cannot specify both.',
          }),
      )
      .exactOptional(),
    ExcludeSpecifiedAccounts: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "A boolean value that excludes the accounts in <code>AccountScope$Accounts</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all members of the organization except for the accounts listed in <code>AccountScope$Accounts</code>. You can either specify a list of accounts to exclude by <code>AccountScope$Accounts</code>, or you can enable management of all accounts by <code>AccountScope$AllAccountsEnabled</code>. You cannot specify both.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Configures the accounts within the administrator's Organizations organization that the specified Firewall Manager administrator can apply policies to.",
  })

export type AccountScope = z.infer<typeof AccountScopeSchema>

export const OrganizationalUnitIdSchema = z
  .string()
  .regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .min(16)
  .max(68)

export type OrganizationalUnitId = z.infer<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitIdListSchema = z.array(OrganizationalUnitIdSchema)

export type OrganizationalUnitIdList = z.infer<typeof OrganizationalUnitIdListSchema>

export const OrganizationalUnitScopeSchema = z
  .object({
    OrganizationalUnits: z
      .intersection(
        OrganizationalUnitIdListSchema,
        z
          .any()
          .meta({
            description:
              'The list of OUs within the organization that the specified Firewall Manager administrator either can or cannot apply policies to, based on the value of <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code>. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>true</code>, then the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs in this list. If <code>OrganizationalUnitScope$ExcludeSpecifiedOrganizationalUnits</code> is set to <code>false</code>, then the Firewall Manager administrator can only apply policies to the OUs in this list.',
          }),
      )
      .exactOptional(),
    AllOrganizationalUnitsEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that indicates if the administrator can apply policies to all OUs within an organization. If true, the administrator can manage all OUs within the organization. You can either enable management of all OUs through this operation, or you can specify OUs to manage in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You cannot specify both.',
          }),
      )
      .exactOptional(),
    ExcludeSpecifiedOrganizationalUnits: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "A boolean value that excludes the OUs in <code>OrganizationalUnitScope$OrganizationalUnits</code> from the administrator's scope. If true, the Firewall Manager administrator can apply policies to all OUs in the organization except for the OUs listed in <code>OrganizationalUnitScope$OrganizationalUnits</code>. You can either specify a list of OUs to exclude by <code>OrganizationalUnitScope$OrganizationalUnits</code>, or you can enable management of all OUs by <code>OrganizationalUnitScope$AllOrganizationalUnitsEnabled</code>. You cannot specify both.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the Organizations organizational units (OUs) that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
  })

export type OrganizationalUnitScope = z.infer<typeof OrganizationalUnitScopeSchema>

export const AWSRegionSchema = z
  .string()
  .regex(/^(af|ap|ca|eu|il|me|mx|sa|us|cn|us-gov)-\w+-\d+$/)
  .min(6)
  .max(32)

export type AWSRegion = z.infer<typeof AWSRegionSchema>

export const AWSRegionListSchema = z.array(AWSRegionSchema).min(0).max(64)

export type AWSRegionList = z.infer<typeof AWSRegionListSchema>

export const RegionScopeSchema = z
  .object({
    Regions: z
      .intersection(
        AWSRegionListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
          }),
      )
      .exactOptional(),
    AllRegionsEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Allows the specified Firewall Manager administrator to manage all Amazon Web Services Regions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can manage.',
  })

export type RegionScope = z.infer<typeof RegionScopeSchema>

export const SecurityServiceTypeSchema = z.enum([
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

export type SecurityServiceType = z.infer<typeof SecurityServiceTypeSchema>

export const SecurityServiceTypeListSchema = z.array(SecurityServiceTypeSchema).min(0).max(32)

export type SecurityServiceTypeList = z.infer<typeof SecurityServiceTypeListSchema>

export const PolicyTypeScopeSchema = z
  .object({
    PolicyTypes: z
      .intersection(
        SecurityServiceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'The list of policy types that the specified Firewall Manager administrator can manage.',
          }),
      )
      .exactOptional(),
    AllPolicyTypesEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Allows the specified Firewall Manager administrator to manage all Firewall Manager policy types, except for third-party policy types. Third-party policy types can only be managed by the Firewall Manager default administrator.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the policy types that the specified Firewall Manager administrator can manage.',
  })

export type PolicyTypeScope = z.infer<typeof PolicyTypeScopeSchema>

export const AdminScopeSchema = z
  .object({
    AccountScope: z
      .intersection(
        AccountScopeSchema,
        z
          .any()
          .meta({
            description:
              'Defines the accounts that the specified Firewall Manager administrator can apply policies to.',
          }),
      )
      .exactOptional(),
    OrganizationalUnitScope: z
      .intersection(
        OrganizationalUnitScopeSchema,
        z
          .any()
          .meta({
            description:
              'Defines the Organizations organizational units that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
          }),
      )
      .exactOptional(),
    RegionScope: z
      .intersection(
        RegionScopeSchema,
        z
          .any()
          .meta({
            description:
              'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can perform actions in.',
          }),
      )
      .exactOptional(),
    PolicyTypeScope: z
      .intersection(
        PolicyTypeScopeSchema,
        z
          .any()
          .meta({
            description:
              'Defines the Firewall Manager policy types that the specified Firewall Manager administrator can create and manage.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the resources that the Firewall Manager administrator can manage. For more information about administrative scope, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
  })

export type AdminScope = z.infer<typeof AdminScopeSchema>

export const OrganizationStatusSchema = z.enum([
  'ONBOARDING',
  'ONBOARDING_COMPLETE',
  'OFFBOARDING',
  'OFFBOARDING_COMPLETE',
])

export type OrganizationStatus = z.infer<typeof OrganizationStatusSchema>

export const GetAdminScopeResponseSchema = z.object({
  AdminScope: z
    .intersection(
      AdminScopeSchema,
      z
        .any()
        .meta({
          description: 'Contains details about the administrative scope of the requested account.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      OrganizationStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetAdminScopeResponse = z.infer<typeof GetAdminScopeResponseSchema>

export const GetAdminScopeRequestSchema = z.object({
  AdminAccount: z.intersection(
    AWSAccountIdSchema,
    z.any().meta({ description: 'The administator account that you want to get the details for.' }),
  ),
})

export type GetAdminScopeRequest = z.infer<typeof GetAdminScopeRequestSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const UpdateTokenSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type UpdateToken = z.infer<typeof UpdateTokenSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const ProtocolSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(20)

export type Protocol = z.infer<typeof ProtocolSchema>

export const IPPortNumberSchema = z.int().min(0).max(65535)

export type IPPortNumber = z.infer<typeof IPPortNumberSchema>

export const AppSchema = z
  .object({
    AppName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: "The application's name." }),
    ),
    Protocol: z.intersection(
      ProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The IP protocol name or number. The name can be one of <code>tcp</code>, <code>udp</code>, or <code>icmp</code>. For information on possible numbers, see <a href="https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Protocol Numbers</a>.',
        }),
    ),
    Port: z.intersection(
      IPPortNumberSchema,
      z.any().meta({ description: "The application's port number, for example <code>80</code>." }),
    ),
  })
  .meta({ description: 'An individual Firewall Manager application.' })

export type App = z.infer<typeof AppSchema>

export const AppsListSchema = z.array(AppSchema)

export type AppsList = z.infer<typeof AppsListSchema>

export const PreviousAppsListSchema = z.record(z.string(), AppsListSchema)

export type PreviousAppsList = z.infer<typeof PreviousAppsListSchema>

export const AppsListDataSchema = z
  .object({
    ListId: z
      .intersection(
        ListIdSchema,
        z.any().meta({ description: 'The ID of the Firewall Manager applications list.' }),
      )
      .exactOptional(),
    ListName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Firewall Manager applications list.' }),
    ),
    ListUpdateToken: z
      .intersection(
        UpdateTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
          }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description: 'The time that the Firewall Manager applications list was created.',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description: 'The time that the Firewall Manager applications list was last updated.',
          }),
      )
      .exactOptional(),
    AppsList: z.intersection(
      AppsListSchema,
      z
        .any()
        .meta({
          description: 'An array of applications in the Firewall Manager applications list.',
        }),
    ),
    PreviousAppsList: z
      .intersection(
        PreviousAppsListSchema,
        z
          .any()
          .meta({
            description:
              'A map of previous version numbers to their corresponding <code>App</code> object arrays.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An Firewall Manager applications list.' })

export type AppsListData = z.infer<typeof AppsListDataSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const GetAppsListResponseSchema = z.object({
  AppsList: z
    .intersection(
      AppsListDataSchema,
      z
        .any()
        .meta({
          description: 'Information about the specified Firewall Manager applications list.',
        }),
    )
    .exactOptional(),
  AppsListArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the applications list.' }),
    )
    .exactOptional(),
})

export type GetAppsListResponse = z.infer<typeof GetAppsListResponseSchema>

export const GetAppsListRequestSchema = z.object({
  ListId: z.intersection(
    ListIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Firewall Manager applications list that you want the details for.',
      }),
  ),
  DefaultList: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
        }),
    )
    .exactOptional(),
})

export type GetAppsListRequest = z.infer<typeof GetAppsListRequestSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ViolationReasonSchema = z.enum([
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

export type ViolationReason = z.infer<typeof ViolationReasonSchema>

export const ResourceTypeSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const LengthBoundedStringSchema = z.string().min(0).max(1024)

export type LengthBoundedString = z.infer<typeof LengthBoundedStringSchema>

export const ComplianceViolatorMetadataSchema = z.record(z.string(), LengthBoundedStringSchema)

export type ComplianceViolatorMetadata = z.infer<typeof ComplianceViolatorMetadataSchema>

export const ComplianceViolatorSchema = z
  .object({
    ResourceId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The resource ID.' }))
      .exactOptional(),
    ViolationReason: z
      .intersection(
        ViolationReasonSchema,
        z
          .any()
          .meta({ description: 'The reason that the resource is not protected by the policy.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For example: <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::CloudFront::Distribution</code>, or <code>AWS::NetworkFirewall::FirewallPolicy</code>.',
          }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        ComplianceViolatorMetadataSchema,
        z
          .any()
          .meta({
            description: "Metadata about the resource that doesn't comply with the policy scope.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the resource that is not protected by the policy.' })

export type ComplianceViolator = z.infer<typeof ComplianceViolatorSchema>

export const ComplianceViolatorsSchema = z.array(ComplianceViolatorSchema)

export type ComplianceViolators = z.infer<typeof ComplianceViolatorsSchema>

export const DetailedInfoSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=,+\-@]*)$/u)
  .min(1)
  .max(4096)

export type DetailedInfo = z.infer<typeof DetailedInfoSchema>

export const IssueInfoMapSchema = z.record(z.string(), DetailedInfoSchema)

export type IssueInfoMap = z.infer<typeof IssueInfoMapSchema>

export const PolicyComplianceDetailSchema = z
  .object({
    PolicyOwner: z
      .intersection(
        AWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account that created the Firewall Manager policy.',
          }),
      )
      .exactOptional(),
    PolicyId: z
      .intersection(
        PolicyIdSchema,
        z.any().meta({ description: 'The ID of the Firewall Manager policy.' }),
      )
      .exactOptional(),
    MemberAccount: z
      .intersection(
        AWSAccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID.' }),
      )
      .exactOptional(),
    Violators: z
      .intersection(
        ComplianceViolatorsSchema,
        z
          .any()
          .meta({
            description:
              "An array of resources that aren't protected by the WAF or Shield Advanced policy or that aren't in compliance with the security group policy.",
          }),
      )
      .exactOptional(),
    EvaluationLimitExceeded: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if over 100 resources are noncompliant with the Firewall Manager policy.',
          }),
      )
      .exactOptional(),
    ExpiredAt: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that indicates when the returned information should be considered out of date.',
          }),
      )
      .exactOptional(),
    IssueInfoMap: z
      .intersection(
        IssueInfoMapSchema,
        z
          .any()
          .meta({
            description:
              'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the noncompliant resources in a member account for a specific Firewall Manager policy. A maximum of 100 entries are displayed. If more than 100 resources are noncompliant, <code>EvaluationLimitExceeded</code> is set to <code>True</code>.',
  })

export type PolicyComplianceDetail = z.infer<typeof PolicyComplianceDetailSchema>

export const GetComplianceDetailResponseSchema = z.object({
  PolicyComplianceDetail: z
    .intersection(
      PolicyComplianceDetailSchema,
      z
        .any()
        .meta({
          description:
            'Information about the resources and the policy that you specified in the <code>GetComplianceDetail</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetComplianceDetailResponse = z.infer<typeof GetComplianceDetailResponseSchema>

export const GetComplianceDetailRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the policy that you want to get the details for. <code>PolicyId</code> is returned by <code>PutPolicy</code> and by <code>ListPolicies</code>.',
      }),
  ),
  MemberAccount: z.intersection(
    AWSAccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account that owns the resources that you want to get the details for.',
      }),
  ),
})

export type GetComplianceDetailRequest = z.infer<typeof GetComplianceDetailRequestSchema>

export const GetNotificationChannelResponseSchema = z.object({
  SnsTopicArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The SNS topic that records Firewall Manager activity. ' }),
    )
    .exactOptional(),
  SnsRoleName: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description: 'The IAM role that is used by Firewall Manager to record activity to SNS.',
        }),
    )
    .exactOptional(),
})

export type GetNotificationChannelResponse = z.infer<typeof GetNotificationChannelResponseSchema>

export const GetNotificationChannelRequestSchema = z.object({})

export type GetNotificationChannelRequest = z.infer<typeof GetNotificationChannelRequestSchema>

export const PolicyUpdateTokenSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type PolicyUpdateToken = z.infer<typeof PolicyUpdateTokenSchema>

export const ManagedServiceDataSchema = z
  .string()
  .regex(/^((?!\\[nr]).)+/)
  .min(1)
  .max(10000)

export type ManagedServiceData = z.infer<typeof ManagedServiceDataSchema>

export const FirewallDeploymentModelSchema = z.enum(['CENTRALIZED', 'DISTRIBUTED'])

export type FirewallDeploymentModel = z.infer<typeof FirewallDeploymentModelSchema>

export const NetworkFirewallPolicySchema = z
  .object({
    FirewallDeploymentModel: z
      .intersection(
        FirewallDeploymentModelSchema,
        z
          .any()
          .meta({
            description:
              'Defines the deployment model to use for the firewall policy. To use a distributed model, set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures the firewall policy deployment model of Network Firewall. For information about Network Firewall deployment models, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/architectures.html">Network Firewall example architectures with routing</a> in the <i>Network Firewall Developer Guide</i>.',
  })

export type NetworkFirewallPolicy = z.infer<typeof NetworkFirewallPolicySchema>

export const ThirdPartyFirewallPolicySchema = z
  .object({
    FirewallDeploymentModel: z
      .intersection(
        FirewallDeploymentModelSchema,
        z
          .any()
          .meta({
            description: 'Defines the deployment model to use for the third-party firewall policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configures the deployment model for the third-party firewall.' })

export type ThirdPartyFirewallPolicy = z.infer<typeof ThirdPartyFirewallPolicySchema>

export const PolicyOptionSchema = z
  .object({
    NetworkFirewallPolicy: z
      .intersection(
        NetworkFirewallPolicySchema,
        z
          .any()
          .meta({ description: 'Defines the deployment model to use for the firewall policy.' }),
      )
      .exactOptional(),
    ThirdPartyFirewallPolicy: z
      .intersection(
        ThirdPartyFirewallPolicySchema,
        z
          .any()
          .meta({ description: 'Defines the policy options for a third-party firewall policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains the Network Firewall firewall policy options to configure the policy's deployment model and third-party firewall policy settings.",
  })

export type PolicyOption = z.infer<typeof PolicyOptionSchema>

export const SecurityServicePolicyDataSchema = z
  .object({
    Type: z.intersection(
      SecurityServiceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy. For security group policies, Firewall Manager supports one security group for each common policy and for each content audit policy. This is an adjustable limit that you can increase by contacting Amazon Web Services Support.',
        }),
    ),
    ManagedServiceData: z
      .intersection(
        ManagedServiceDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>Details about the service that are specific to the service type, in JSON format. </p> <ul> <li> <p>Example: <code>DNS_FIREWALL</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>IMPORT_NETWORK_FIREWALL</code> <code>"{\\"type\\":\\"IMPORT_NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:000000000000:stateless-rulegroup\\/rg1\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:drop\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:pass\\"],\\"networkFirewallStatelessCustomActions\\":[],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-west-2:aws-managed:stateful-rulegroup\\/ThreatSignaturesEmergingEventsStrictOrder\\",\\"priority\\":8}],\\"networkFirewallStatefulEngineOptions\\":{\\"ruleOrder\\":\\"STRICT_ORDER\\"},\\"networkFirewallStatefulDefaultActions\\":[\\"aws:drop_strict\\"]}}"</code> </p> <p> <code>"{\\"type\\":\\"DNS_FIREWALL\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-1\\",\\"priority\\":10}],\\"postProcessRuleGroups\\":[{\\"ruleGroupId\\":\\"rslvr-frg-2\\",\\"priority\\":9911}]}"</code> </p> <note> <p>Valid values for <code>preProcessRuleGroups</code> are between 1 and 99. Valid values for <code>postProcessRuleGroups</code> are between 9901 and 10000.</p> </note> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Centralized deployment model</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"awsNetworkFirewallConfig\\":{\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}},\\"firewallDeploymentModel\\":{\\"centralizedFirewallDeploymentModel\\":{\\"centralizedFirewallOrchestrationConfig\\":{\\"inspectionVpcIds\\":[{\\"resourceId\\":\\"vpc-1234\\",\\"accountId\\":\\"123456789011\\"}],\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneId\\":null,\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"allowedIPV4CidrList\\":[]}}}}"</code> </p> <p> To use the centralized deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>CENTRALIZED</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"OFF\\"},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p> With automatic Availbility Zone configuration, Firewall Manager chooses which Availability Zones to create the endpoints in. To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with automatic Availability Zone configuration and route management</p> <p> <code> "{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\",\\"192.168.0.0/28\\"],\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"]},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\": \\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":true}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\", \\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{ \\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[ \\"10.0.0.0/28\\"]}]} },\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"OFF\\",\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p> With custom Availability Zone configuration, you define which specific Availability Zones to create endpoints in by configuring <code>firewallCreationConfig</code>. To configure the Availability Zones in <code>firewallCreationConfig</code>, specify either the <code>availabilityZoneName</code> or <code>availabilityZoneId</code> parameter, not both parameters. </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>NETWORK_FIREWALL</code> - Distributed deployment model with custom Availability Zone configuration and route management</p> <p> <code>"{\\"type\\":\\"NETWORK_FIREWALL\\",\\"networkFirewallStatelessRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateless-rulegroup/test\\",\\"priority\\":1}],\\"networkFirewallStatelessDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"customActionName\\"],\\"networkFirewallStatelessFragmentDefaultActions\\":[\\"aws:forward_to_sfe\\",\\"fragmentcustomactionname\\"],\\"networkFirewallStatelessCustomActions\\":[{\\"actionName\\":\\"customActionName\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"metricdimensionvalue\\"}]}}},{\\"actionName\\":\\"fragmentcustomactionname\\",\\"actionDefinition\\":{\\"publishMetricAction\\":{\\"dimensions\\":[{\\"value\\":\\"fragmentmetricdimensionvalue\\"}]}}}],\\"networkFirewallStatefulRuleGroupReferences\\":[{\\"resourceARN\\":\\"arn:aws:network-firewall:us-east-1:123456789011:stateful-rulegroup/test\\"}],\\"networkFirewallOrchestrationConfig\\":{\\"firewallCreationConfig\\":{\\"endpointLocation\\":{\\"availabilityZoneConfigList\\":[{\\"availabilityZoneName\\":\\"us-east-1a\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]},{\\"availabilityZoneName\\":\\"us-east-1b\\",\\"allowedIPV4CidrList\\":[\\"10.0.0.0/28\\"]}]}},\\"singleFirewallEndpointPerVPC\\":false,\\"allowedIPV4CidrList\\":null,\\"routeManagementAction\\":\\"MONITOR\\",\\"routeManagementTargetTypes\\":[\\"InternetGateway\\"],\\"routeManagementConfig\\":{\\"allowCrossAZTrafficIfNoEndpoint\\":true}},\\"networkFirewallLoggingConfiguration\\":{\\"logDestinationConfigs\\":[{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"ALERT\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}},{\\"logDestinationType\\":\\"S3\\",\\"logType\\":\\"FLOW\\",\\"logDestination\\":{\\"bucketName\\":\\"s3-bucket-name\\"}}],\\"overrideExistingConfig\\":boolean}}" </code> </p> <p>To use the distributed deployment model, you must set <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_PolicyOption.html">PolicyOption</a> to <code>NULL</code>. </p> </li> <li> <p>Example: <code>THIRD_PARTY_FIREWALL</code> </p> <p> <code>"{ "type":"THIRD_PARTY_FIREWALL", "thirdPartyFirewall":"PALO_ALTO_NETWORKS_CLOUD_NGFW", "thirdPartyFirewallConfig":{ "thirdPartyFirewallPolicyList":["global-1"] }, "firewallDeploymentModel":{ "distributedFirewallDeploymentModel":{ "distributedFirewallOrchestrationConfig":{ "firewallCreationConfig":{ "endpointLocation":{ "availabilityZoneConfigList":[ { "availabilityZoneName":"${AvailabilityZone}" } ] } }, "allowedIPV4CidrList":[ ] } } } }"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_COMMON</code> - Security group tag distribution </p> <p> <code>""{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"revertManualSecurityGroupChanges\\":true,\\"exclusiveResourceSecurityGroupManagement\\":false,\\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":false,\\"enableTagDistribution\\":true}""</code> </p> <p> Firewall Manager automatically distributes tags from the primary group to the security groups created by this policy. To use security group tag distribution, you must also set <code>revertManualSecurityGroupChanges</code> to <code>true</code>, otherwise Firewall Manager won\'t be able to create the policy. When you enable <code>revertManualSecurityGroupChanges</code>, Firewall Manager identifies and reports when the security groups created by this policy become non-compliant. </p> <p> Firewall Manager won\'t distrubute system tags added by Amazon Web Services services into the replica security groups. System tags begin with the <code>aws:</code> prefix. </p> </li> <li> <p>Example: Shared VPCs. Apply the preceding policy to resources in shared VPCs as well as to those in VPCs that the account owns </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_COMMON\\",\\"revertManualSecurityGroupChanges\\":false,\\"exclusiveResourceSecurityGroupManagement\\":false, \\"applyToAllEC2InstanceENIs\\":false,\\"includeSharedVPC\\":true,\\"securityGroups\\":[{\\"id\\":\\" sg-000e55995d61a06bd\\"}]}"</code> </p> </li> <li> <p>Example: <code>SECURITY_GROUPS_CONTENT_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_CONTENT_AUDIT\\",\\"securityGroups\\":[{\\"id\\":\\"sg-000e55995d61a06bd\\"}],\\"securityGroupAction\\":{\\"type\\":\\"ALLOW\\"}}"</code> </p> <p>The security group action for content audit can be <code>ALLOW</code> or <code>DENY</code>. For <code>ALLOW</code>, all in-scope security group rules must be within the allowed range of the policy\'s security group rules. For <code>DENY</code>, all in-scope security group rules must not contain a value or a range that matches a rule value or range in the policy security group.</p> </li> <li> <p>Example: <code>SECURITY_GROUPS_USAGE_AUDIT</code> </p> <p> <code>"{\\"type\\":\\"SECURITY_GROUPS_USAGE_AUDIT\\",\\"deleteUnusedSecurityGroups\\":true,\\"coalesceRedundantSecurityGroups\\":true}"</code> </p> </li> <li> <p>Specification for <code>SHIELD_ADVANCED</code> for Amazon CloudFront distributions </p> <p> <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED|IGNORED|DISABLED\\", \\"automaticResponseAction\\":\\"BLOCK|COUNT\\"}, \\"overrideCustomerWebaclClassic\\":true|false}"</code> </p> <p>For example: <code>"{\\"type\\":\\"SHIELD_ADVANCED\\",\\"automaticResponseConfiguration\\": {\\"automaticResponseStatus\\":\\"ENABLED\\", \\"automaticResponseAction\\":\\"COUNT\\"}}"</code> </p> <p>The default value for <code>automaticResponseStatus</code> is <code>IGNORED</code>. The value for <code>automaticResponseAction</code> is only required when <code>automaticResponseStatus</code> is set to <code>ENABLED</code>. The default value for <code>overrideCustomerWebaclClassic</code> is <code>false</code>.</p> <p>For other resource types that you can protect with a Shield Advanced policy, this <code>ManagedServiceData</code> configuration is an empty string.</p> </li> <li> <p>Example: <code>WAFV2</code> - Account takeover prevention and Bot Control managed rule groups, and rule action override </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesATPRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesATPRuleSet\\":{\\"loginPath\\":\\"/loginpath\\",\\"requestInspection\\":{\\"payloadType\\":\\"FORM_ENCODED|JSON\\",\\"usernameField\\":{\\"identifier\\":\\"/form/username\\"},\\"passwordField\\":{\\"identifier\\":\\"/form/password\\"}}}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true},{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesBotControlRuleSet\\",\\"managedRuleGroupConfigs\\":[{\\"awsmanagedRulesBotControlRuleSet\\":{\\"inspectionLevel\\":\\"TARGETED|COMMON\\"}}]},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true,\\"ruleActionOverrides\\":[{\\"name\\":\\"Rule1\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}},{\\"name\\":\\"Rule2\\",\\"actionToUse\\":{\\"allow|block|count|captcha|challenge\\":{}}}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <ul> <li> <p>Fraud Control account takeover prevention (ATP) - For information about the properties available for <code>AWSManagedRulesATPRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesATPRuleSet.html">AWSManagedRulesATPRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Bot Control - For information about <code>AWSManagedRulesBotControlRuleSet</code> managed rule groups, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_AWSManagedRulesBotControlRuleSet.html">AWSManagedRulesBotControlRuleSet</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Rule action overrides - Firewall Manager supports rule action overrides only for managed rule groups. To configure a <code>RuleActionOverrides</code> add the <code>Name</code> of the rule to override, and <code>ActionToUse</code>, which is the new action to use for the rule. For information about using rule action override, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_RuleActionOverride.html">RuleActionOverride</a> in the <i>WAF API Reference</i>.</p> </li> </ul> </li> <li> <p>Example: <code>WAFV2</code> - <code>CAPTCHA</code> and <code>Challenge</code> configs </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[],\\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\":null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":null,\\"sampledRequestsEnabledForDefaultActions\\":true,\\"captchaConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":500}},\\"challengeConfig\\":{\\"immunityTimeProperty\\":{\\"immunityTime\\":800}},\\"tokenDomains\\":[\\"google.com\\",\\"amazon.com\\"]}"</code> </p> <p>If you update the policy\'s values for <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code>, Firewall Manager will overwrite your local web ACLs to contain the new value(s). However, if you don\'t update the policy\'s <code>captchaConfig</code>, <code>challengeConfig</code>, or <code>tokenDomains</code> values, the values in your local web ACLs will remain unchanged. For information about CAPTCHA and Challenge configs, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_CaptchaConfig.html">CaptchaConfig</a> and <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_ChallengeConfig.html">ChallengeConfig</a> in the <i>WAF API Reference</i>.</p> </li> <li> <p>Example: <code>WAFV2</code> - Firewall Manager support for WAF managed rule group versioning </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null,\\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\":{\\"versionEnabled\\":true,\\"version\\":\\"Version_2.0\\",\\"vendorName\\":\\"AWS\\",\\"managedRuleGroupName\\":\\"AWSManagedRulesCommonRuleSet\\"},\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[{\\"name\\":\\"NoUserAgent_HEADER\\"}]}],\\"postProcessRuleGroups\\":[],\\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"overrideCustomerWebACLAssociation\\":false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\":[\\"arn:aws:firehose:us-west-2:12345678912:deliverystream/aws-waf-logs-fms-admin-destination\\"],\\"redactedFields\\":[{\\"redactedFieldType\\":\\"SingleHeader\\",\\"redactedFieldValue\\":\\"Cookies\\"},{\\"redactedFieldType\\":\\"Method\\"}]}}"</code> </p> <p> To use a specific version of a WAF managed rule group in your Firewall Manager policy, you must set <code>versionEnabled</code> to <code>true</code>, and set <code>version</code> to the version you\'d like to use. If you don\'t set <code>versionEnabled</code> to <code>true</code>, or if you omit <code>versionEnabled</code>, then Firewall Manager uses the default version of the WAF managed rule group. </p> </li> <li> <p>Example: <code>WAFV2</code> - Logging configurations </p> <p> <code>"{\\"type\\":\\"WAFV2\\",\\"preProcessRuleGroups\\":[{\\"ruleGroupArn\\":null, \\"overrideAction\\":{\\"type\\":\\"NONE\\"},\\"managedRuleGroupIdentifier\\": {\\"versionEnabled\\":null,\\"version\\":null,\\"vendorName\\":\\"AWS\\", \\"managedRuleGroupName\\":\\"AWSManagedRulesAdminProtectionRuleSet\\"} ,\\"ruleGroupType\\":\\"ManagedRuleGroup\\",\\"excludeRules\\":[], \\"sampledRequestsEnabled\\":true}],\\"postProcessRuleGroups\\":[], \\"defaultAction\\":{\\"type\\":\\"ALLOW\\"},\\"customRequestHandling\\" :null,\\"customResponse\\":null,\\"overrideCustomerWebACLAssociation\\" :false,\\"loggingConfiguration\\":{\\"logDestinationConfigs\\": [\\"arn:aws:s3:::aws-waf-logs-example-bucket\\"] ,\\"redactedFields\\":[],\\"loggingFilterConfigs\\":{\\"defaultBehavior\\":\\"KEEP\\", \\"filters\\":[{\\"behavior\\":\\"KEEP\\",\\"requirement\\":\\"MEETS_ALL\\", \\"conditions\\":[{\\"actionCondition\\":\\"CAPTCHA\\"},{\\"actionCondition\\": \\"CHALLENGE\\"}, {\\"actionCondition\\":\\"EXCLUDED_AS_COUNT\\"}]}]}},\\"sampledRequestsEnabledForDefaultActions\\":true}"</code> </p> <p>Firewall Manager supports Amazon Kinesis Data Firehose and Amazon S3 as the <code>logDestinationConfigs</code> in your <code>loggingConfiguration</code>. For information about WAF logging configurations, see <a href="https://docs.aws.amazon.com/waf/latest/APIReference/API_LoggingConfiguration.html">LoggingConfiguration</a> in the <i>WAF API Reference</i> </p> <p>In the <code>loggingConfiguration</code>, you can specify one <code>logDestinationConfigs</code>. Optionally provide as many as 20 <code>redactedFields</code>. The <code>RedactedFieldType</code> must be one of <code>URI</code>, <code>QUERY_STRING</code>, <code>HEADER</code>, or <code>METHOD</code>.</p> </li> <li> <p>Example: <code>WAF Classic</code> </p> <p> <code>"{\\"type\\": \\"WAF\\", \\"ruleGroups\\": [{\\"id\\":\\"12345678-1bcd-9012-efga-0987654321ab\\", \\"overrideAction\\" : {\\"type\\": \\"COUNT\\"}}], \\"defaultAction\\": {\\"type\\": \\"BLOCK\\"}}"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PolicyOption: z
      .intersection(
        PolicyOptionSchema,
        z
          .any()
          .meta({
            description:
              'Contains the Network Firewall firewall policy options to configure a centralized deployment model.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details about the security service that is being used to protect the resources.',
  })

export type SecurityServicePolicyData = z.infer<typeof SecurityServicePolicyDataSchema>

export const ResourceTypeListSchema = z.array(ResourceTypeSchema)

export type ResourceTypeList = z.infer<typeof ResourceTypeListSchema>

export const ResourceTagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type ResourceTagKey = z.infer<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type ResourceTagValue = z.infer<typeof ResourceTagValueSchema>

export const ResourceTagSchema = z
  .object({
    Key: z.intersection(
      ResourceTagKeySchema,
      z.any().meta({ description: 'The resource tag key.' }),
    ),
    Value: z
      .intersection(
        ResourceTagValueSchema,
        z.any().meta({ description: 'The resource tag value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The resource tags that Firewall Manager uses to determine if a particular resource should be included or excluded from the Firewall Manager policy. Tags enable you to categorize your Amazon Web Services resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value. Firewall Manager combines the tags with "AND" so that, if you add more than one tag to a policy scope, a resource must have all the specified tags to be included or excluded. For more information, see <a href="https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/tag-editor.html">Working with Tag Editor</a>.',
  })

export type ResourceTag = z.infer<typeof ResourceTagSchema>

export const ResourceTagsSchema = z.array(ResourceTagSchema).min(0).max(8)

export type ResourceTags = z.infer<typeof ResourceTagsSchema>

export const CustomerPolicyScopeIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type CustomerPolicyScopeId = z.infer<typeof CustomerPolicyScopeIdSchema>

export const CustomerPolicyScopeIdListSchema = z.array(CustomerPolicyScopeIdSchema)

export type CustomerPolicyScopeIdList = z.infer<typeof CustomerPolicyScopeIdListSchema>

export const CustomerPolicyScopeMapSchema = z.record(z.string(), CustomerPolicyScopeIdListSchema)

export type CustomerPolicyScopeMap = z.infer<typeof CustomerPolicyScopeMapSchema>

export const ResourceSetIdsSchema = z.array(Base62IdSchema)

export type ResourceSetIds = z.infer<typeof ResourceSetIdsSchema>

export const ResourceDescriptionSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type ResourceDescription = z.infer<typeof ResourceDescriptionSchema>

export const CustomerPolicyStatusSchema = z.enum(['ACTIVE', 'OUT_OF_ADMIN_SCOPE'])

export type CustomerPolicyStatus = z.infer<typeof CustomerPolicyStatusSchema>

export const PolicySchema = z
  .object({
    PolicyId: z
      .intersection(
        PolicyIdSchema,
        z.any().meta({ description: 'The ID of the Firewall Manager policy.' }),
      )
      .exactOptional(),
    PolicyName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Firewall Manager policy.' }),
    ),
    PolicyUpdateToken: z
      .intersection(
        PolicyUpdateTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for each update to the policy. When issuing a <code>PutPolicy</code> request, the <code>PolicyUpdateToken</code> in the request must match the <code>PolicyUpdateToken</code> of the current policy version. To get the <code>PolicyUpdateToken</code> of the current policy version, use a <code>GetPolicy</code> request.',
          }),
      )
      .exactOptional(),
    SecurityServicePolicyData: z.intersection(
      SecurityServicePolicyDataSchema,
      z
        .any()
        .meta({
          description:
            'Details about the security service that is being used to protect the resources.',
        }),
    ),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. To apply this policy to multiple resource types, specify a resource type of <code>ResourceTypeList</code> and then specify the resource types in a <code>ResourceTypeList</code>.</p> <p>For WAF and Shield Advanced, resource types include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code>, <code>AWS::ElasticLoadBalancing::LoadBalancer</code>, <code>AWS::EC2::EIP</code>, and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.</p>',
        }),
    ),
    ResourceTypeList: z
      .intersection(
        ResourceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>ResourceType</code> objects. Use this only to specify multiple resource types. To specify a single resource type, use <code>ResourceType</code>.',
          }),
      )
      .exactOptional(),
    ResourceTags: z
      .intersection(
        ResourceTagsSchema,
        z.any().meta({ description: 'An array of <code>ResourceTag</code> objects.' }),
      )
      .exactOptional(),
    ExcludeResourceTags: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If set to <code>True</code>, resources with the tags that are specified in the <code>ResourceTag</code> array are not in scope of the policy. If set to <code>False</code>, and the <code>ResourceTag</code> array is not null, only resources with the specified tags are in scope of the policy.',
        }),
    ),
    RemediationEnabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Indicates if the policy should be automatically applied to new resources.',
        }),
    ),
    DeleteUnusedFMManagedResources: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
          }),
      )
      .exactOptional(),
    IncludeMap: z
      .intersection(
        CustomerPolicyScopeMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to include in the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ExcludeMap: z
      .intersection(
        CustomerPolicyScopeMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Amazon Web Services account IDs and Organizations organizational units (OUs) to exclude from the policy. Specifying an OU is the equivalent of specifying all accounts in the OU and in any of its child OUs, including any child OUs and accounts that are added at a later time.</p> <p>You can specify inclusions or exclusions, but not both. If you specify an <code>IncludeMap</code>, Firewall Manager applies the policy to all accounts specified by the <code>IncludeMap</code>, and does not evaluate any <code>ExcludeMap</code> specifications. If you do not specify an <code>IncludeMap</code>, then Firewall Manager applies the policy to all accounts except for those specified by the <code>ExcludeMap</code>.</p> <p>You can specify account IDs, OUs, or a combination: </p> <ul> <li> <p>Specify account IDs by setting the key to <code>ACCOUNT</code>. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”]}</code>.</p> </li> <li> <p>Specify OUs by setting the key to <code>ORG_UNIT</code>. For example, the following is a valid map: <code>{“ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> <li> <p>Specify accounts and OUs together in a single map, separated with a comma. For example, the following is a valid map: <code>{“ACCOUNT” : [“accountID1”, “accountID2”], “ORG_UNIT” : [“ouid111”, “ouid112”]}</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceSetIds: z
      .intersection(
        ResourceSetIdsSchema,
        z
          .any()
          .meta({ description: 'The unique identifiers of the resource sets used by the policy.' }),
      )
      .exactOptional(),
    PolicyDescription: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'The definition of the Network Firewall firewall policy.' }),
      )
      .exactOptional(),
    PolicyStatus: z
      .intersection(
        CustomerPolicyStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An Firewall Manager policy.' })

export type Policy = z.infer<typeof PolicySchema>

export const GetPolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      PolicySchema,
      z.any().meta({ description: 'Information about the specified Firewall Manager policy.' }),
    )
    .exactOptional(),
  PolicyArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the specified policy.' }),
    )
    .exactOptional(),
})

export type GetPolicyResponse = z.infer<typeof GetPolicyResponseSchema>

export const GetPolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Firewall Manager policy that you want the details for.',
      }),
  ),
})

export type GetPolicyRequest = z.infer<typeof GetPolicyRequestSchema>

export const InvalidTypeExceptionSchema = z.any()

export type InvalidTypeException = z.infer<typeof InvalidTypeExceptionSchema>

export const ProtectionDataSchema = z.string()

export type ProtectionData = z.infer<typeof ProtectionDataSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(4096)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const GetProtectionStatusResponseSchema = z.object({
  AdminAccountId: z
    .intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the Firewall Manager administrator account for this policy.',
        }),
    )
    .exactOptional(),
  ServiceType: z
    .intersection(
      SecurityServiceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The service type that is protected by the policy. Currently, this is always <code>SHIELD_ADVANCED</code>.',
        }),
    )
    .exactOptional(),
  Data: z
    .intersection(
      ProtectionDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>Details about the attack, including the following:</p> <ul> <li> <p>Attack type</p> </li> <li> <p>Account ID</p> </li> <li> <p>ARN of the resource attacked</p> </li> <li> <p>Start time of the attack</p> </li> <li> <p>End time of the attack (ongoing attacks will not have an end time)</p> </li> </ul> <p>The details are in JSON format. </p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If you have more objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more objects, submit another <code>GetProtectionStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.</p> <p>Amazon Web Services SDKs provide auto-pagination that identify <code>NextToken</code> in a response and make subsequent request calls automatically on your behalf. However, this feature is not supported by <code>GetProtectionStatus</code>. You must submit subsequent requests with <code>NextToken</code> using your own processes. </p>',
        }),
    )
    .exactOptional(),
})

export type GetProtectionStatusResponse = z.infer<typeof GetProtectionStatusResponseSchema>

export const PaginationMaxResultsSchema = z.int().min(1).max(100)

export type PaginationMaxResults = z.infer<typeof PaginationMaxResultsSchema>

export const GetProtectionStatusRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the policy for which you want to get the attack information.',
      }),
  ),
  MemberAccountId: z
    .intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account that is in scope of the policy that you want to get the details for.',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description:
            'The start of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time period to query for the attacks. This is a <code>timestamp</code> type. The request syntax listing indicates a <code>number</code> type because the default used by Firewall Manager is Unix time in seconds. However, any valid <code>timestamp</code> format is allowed.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response, which you can use to retrieve another group of objects. For the second and subsequent <code>GetProtectionStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of objects.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of objects that you want Firewall Manager to return for this request. If you have more objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of objects.',
        }),
    )
    .exactOptional(),
})

export type GetProtectionStatusRequest = z.infer<typeof GetProtectionStatusRequestSchema>

export const ProtocolsListSchema = z.array(ProtocolSchema)

export type ProtocolsList = z.infer<typeof ProtocolsListSchema>

export const PreviousProtocolsListSchema = z.record(z.string(), ProtocolsListSchema)

export type PreviousProtocolsList = z.infer<typeof PreviousProtocolsListSchema>

export const ProtocolsListDataSchema = z
  .object({
    ListId: z
      .intersection(
        ListIdSchema,
        z.any().meta({ description: 'The ID of the Firewall Manager protocols list.' }),
      )
      .exactOptional(),
    ListName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the Firewall Manager protocols list.' }),
    ),
    ListUpdateToken: z
      .intersection(
        UpdateTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for each update to the list. When you update the list, the update token must match the token of the current version of the application list. You can retrieve the update token by getting the list. ',
          }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({ description: 'The time that the Firewall Manager protocols list was created.' }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description: 'The time that the Firewall Manager protocols list was last updated.',
          }),
      )
      .exactOptional(),
    ProtocolsList: z.intersection(
      ProtocolsListSchema,
      z
        .any()
        .meta({ description: 'An array of protocols in the Firewall Manager protocols list.' }),
    ),
    PreviousProtocolsList: z
      .intersection(
        PreviousProtocolsListSchema,
        z
          .any()
          .meta({
            description:
              'A map of previous version numbers to their corresponding protocol arrays.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An Firewall Manager protocols list.' })

export type ProtocolsListData = z.infer<typeof ProtocolsListDataSchema>

export const GetProtocolsListResponseSchema = z.object({
  ProtocolsList: z
    .intersection(
      ProtocolsListDataSchema,
      z
        .any()
        .meta({ description: 'Information about the specified Firewall Manager protocols list.' }),
    )
    .exactOptional(),
  ProtocolsListArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the specified protocols list.' }),
    )
    .exactOptional(),
})

export type GetProtocolsListResponse = z.infer<typeof GetProtocolsListResponseSchema>

export const GetProtocolsListRequestSchema = z.object({
  ListId: z.intersection(
    ListIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Firewall Manager protocols list that you want the details for.',
      }),
  ),
  DefaultList: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the list to retrieve is a default list owned by Firewall Manager.',
        }),
    )
    .exactOptional(),
})

export type GetProtocolsListRequest = z.infer<typeof GetProtocolsListRequestSchema>

export const NameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type Description = z.infer<typeof DescriptionSchema>

export const ResourceSetStatusSchema = z.enum(['ACTIVE', 'OUT_OF_ADMIN_SCOPE'])

export type ResourceSetStatus = z.infer<typeof ResourceSetStatusSchema>

export const ResourceSetSchema = z
  .object({
    Id: z
      .intersection(
        Base62IdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the resource set.' }),
      )
      .exactOptional(),
    UpdateToken: z
      .intersection(
        UpdateTokenSchema,
        z
          .any()
          .meta({
            description:
              "<p>An optional token that you can use for optimistic locking. Firewall Manager returns a token to your requests that access the resource set. The token marks the state of the resource set resource at the time of the request. Update tokens are not allowed when creating a resource set. After creation, each subsequent update call to the resource set requires the update token. </p> <p>To make an unconditional change to the resource set, omit the token in your update request. Without the token, Firewall Manager performs your updates regardless of whether the resource set has changed since you last retrieved it.</p> <p>To make a conditional change to the resource set, provide the token in your update request. Firewall Manager uses the token to ensure that the resource set hasn't changed since you last retrieved it. If it has changed, the operation fails with an <code>InvalidTokenException</code>. If this happens, retrieve the resource set again to get a current copy of it with a new token. Reapply your changes as needed, then try the operation again using the new token. </p>",
          }),
      )
      .exactOptional(),
    ResourceTypeList: z.intersection(
      ResourceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'Determines the resources that can be associated to the resource set. Depending on your setting for max results and the number of resource sets, a single call might not return the full list.',
        }),
    ),
    LastUpdateTime: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The last time that the resource set was changed.' }),
      )
      .exactOptional(),
    ResourceSetStatus: z
      .intersection(
        ResourceSetStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of resources to include in a policy.' })

export type ResourceSet = z.infer<typeof ResourceSetSchema>

export const GetResourceSetResponseSchema = z.object({
  ResourceSet: z.intersection(
    ResourceSetSchema,
    z.any().meta({ description: 'Information about the specified resource set.' }),
  ),
  ResourceSetArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource set.' }),
  ),
})

export type GetResourceSetResponse = z.infer<typeof GetResourceSetResponseSchema>

export const GetResourceSetRequestSchema = z.object({
  Identifier: z.intersection(
    Base62IdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
  ),
})

export type GetResourceSetRequest = z.infer<typeof GetResourceSetRequestSchema>

export const MarketplaceSubscriptionOnboardingStatusSchema = z.enum([
  'NO_SUBSCRIPTION',
  'NOT_COMPLETE',
  'COMPLETE',
])

export type MarketplaceSubscriptionOnboardingStatus = z.infer<
  typeof MarketplaceSubscriptionOnboardingStatusSchema
>

export const GetThirdPartyFirewallAssociationStatusResponseSchema = z.object({
  ThirdPartyFirewallStatus: z
    .intersection(
      ThirdPartyFirewallAssociationStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The current status for setting a Firewall Manager policy administrators account as an administrator of the third-party firewall tenant.</p> <ul> <li> <p> <code>ONBOARDING</code> - The Firewall Manager policy administrator is being designated as a tenant administrator.</p> </li> <li> <p> <code>ONBOARD_COMPLETE</code> - The Firewall Manager policy administrator is designated as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARDING</code> - The Firewall Manager policy administrator is being removed as a tenant administrator.</p> </li> <li> <p> <code>OFFBOARD_COMPLETE</code> - The Firewall Manager policy administrator has been removed as a tenant administrator.</p> </li> <li> <p> <code>NOT_EXIST</code> - The Firewall Manager policy administrator doesn't exist as a tenant administrator.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  MarketplaceOnboardingStatus: z
    .intersection(
      MarketplaceSubscriptionOnboardingStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status for subscribing to the third-party firewall vendor in the Amazon Web Services Marketplace.</p> <ul> <li> <p> <code>NO_SUBSCRIPTION</code> - The Firewall Manager policy administrator isn't subscribed to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The Firewall Manager policy administrator is in the process of subscribing to the third-party firewall service in the Amazon Web Services Marketplace, but doesn't yet have an active subscription.</p> </li> <li> <p> <code>COMPLETE</code> - The Firewall Manager policy administrator has an active subscription to the third-party firewall service in the Amazon Web Services Marketplace.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type GetThirdPartyFirewallAssociationStatusResponse = z.infer<
  typeof GetThirdPartyFirewallAssociationStatusResponseSchema
>

export const GetThirdPartyFirewallAssociationStatusRequestSchema = z.object({
  ThirdPartyFirewall: z.intersection(
    ThirdPartyFirewallSchema,
    z.any().meta({ description: 'The name of the third-party firewall vendor.' }),
  ),
})

export type GetThirdPartyFirewallAssociationStatusRequest = z.infer<
  typeof GetThirdPartyFirewallAssociationStatusRequestSchema
>

export const ViolationTargetSchema = z.string().regex(/.*/).min(0).max(1024)

export type ViolationTarget = z.infer<typeof ViolationTargetSchema>

export const ReferenceRuleSchema = z.string()

export type ReferenceRule = z.infer<typeof ReferenceRuleSchema>

export const TargetViolationReasonSchema = z.string().regex(/\w+/).min(0).max(256)

export type TargetViolationReason = z.infer<typeof TargetViolationReasonSchema>

export const TargetViolationReasonsSchema = z.array(TargetViolationReasonSchema)

export type TargetViolationReasons = z.infer<typeof TargetViolationReasonsSchema>

export const PartialMatchSchema = z
  .object({
    Reference: z
      .intersection(
        ReferenceRuleSchema,
        z
          .any()
          .meta({
            description:
              'The reference rule from the primary security group of the Firewall Manager policy.',
          }),
      )
      .exactOptional(),
    TargetViolationReasons: z
      .intersection(
        TargetViolationReasonsSchema,
        z.any().meta({ description: 'The violation reason.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The reference rule that partially matches the <code>ViolationTarget</code> rule and violation reason.',
  })

export type PartialMatch = z.infer<typeof PartialMatchSchema>

export const PartialMatchesSchema = z.array(PartialMatchSchema)

export type PartialMatches = z.infer<typeof PartialMatchesSchema>

export const RemediationActionTypeSchema = z.enum(['REMOVE', 'MODIFY'])

export type RemediationActionType = z.infer<typeof RemediationActionTypeSchema>

export const RemediationActionDescriptionSchema = z.string().regex(/.*/).min(0).max(1024)

export type RemediationActionDescription = z.infer<typeof RemediationActionDescriptionSchema>

export const CIDRSchema = z
  .string()
  .regex(/[a-f0-9:.\/]+/)
  .min(0)
  .max(256)

export type CIDR = z.infer<typeof CIDRSchema>

export const SecurityGroupRuleDescriptionSchema = z
  .object({
    IPV4Range: z
      .intersection(
        CIDRSchema,
        z.any().meta({ description: 'The IPv4 ranges for the security group rule.' }),
      )
      .exactOptional(),
    IPV6Range: z
      .intersection(
        CIDRSchema,
        z.any().meta({ description: 'The IPv6 ranges for the security group rule.' }),
      )
      .exactOptional(),
    PrefixListId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the prefix list for the security group rule.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              'The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number.',
          }),
      )
      .exactOptional(),
    FromPort: z
      .intersection(
        IPPortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The start of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number. A value of <code>-1</code> indicates all ICMP/ICMPv6 types.',
          }),
      )
      .exactOptional(),
    ToPort: z
      .intersection(
        IPPortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The end of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code. A value of <code>-1</code> indicates all ICMP/ICMPv6 codes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a set of permissions for a security group rule.' })

export type SecurityGroupRuleDescription = z.infer<typeof SecurityGroupRuleDescriptionSchema>

export const SecurityGroupRemediationActionSchema = z
  .object({
    RemediationActionType: z
      .intersection(
        RemediationActionTypeSchema,
        z.any().meta({ description: 'The remediation action that will be performed.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RemediationActionDescriptionSchema,
        z.any().meta({ description: 'Brief description of the action that will be performed.' }),
      )
      .exactOptional(),
    RemediationResult: z
      .intersection(
        SecurityGroupRuleDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The final state of the rule specified in the <code>ViolationTarget</code> after it is remediated.',
          }),
      )
      .exactOptional(),
    IsDefaultAction: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates if the current action is the default action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Remediation option for the rule specified in the <code>ViolationTarget</code>.',
  })

export type SecurityGroupRemediationAction = z.infer<typeof SecurityGroupRemediationActionSchema>

export const SecurityGroupRemediationActionsSchema = z.array(SecurityGroupRemediationActionSchema)

export type SecurityGroupRemediationActions = z.infer<typeof SecurityGroupRemediationActionsSchema>

export const AwsVPCSecurityGroupViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'The security group rule that is being evaluated.' }),
      )
      .exactOptional(),
    ViolationTargetDescription: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({ description: 'A description of the security group that violates the policy.' }),
      )
      .exactOptional(),
    PartialMatches: z
      .intersection(
        PartialMatchesSchema,
        z
          .any()
          .meta({
            description:
              'List of rules specified in the security group of the Firewall Manager policy that partially match the <code>ViolationTarget</code> rule.',
          }),
      )
      .exactOptional(),
    PossibleSecurityGroupRemediationActions: z
      .intersection(
        SecurityGroupRemediationActionsSchema,
        z
          .any()
          .meta({
            description:
              'Remediation options for the rule specified in the <code>ViolationTarget</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Violation detail for the rule violation in a security group when compared to the primary security group of the Firewall Manager policy.',
  })

export type AwsVPCSecurityGroupViolation = z.infer<typeof AwsVPCSecurityGroupViolationSchema>

export const ResourceIdListSchema = z.array(ResourceIdSchema)

export type ResourceIdList = z.infer<typeof ResourceIdListSchema>

export const AwsEc2NetworkInterfaceViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'The resource ID of the network interface.' }),
      )
      .exactOptional(),
    ViolatingSecurityGroups: z
      .intersection(
        ResourceIdListSchema,
        z
          .any()
          .meta({
            description:
              'List of security groups that violate the rules specified in the primary security group of the Firewall Manager policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Violation detail for network interfaces associated with an EC2 instance.' })

export type AwsEc2NetworkInterfaceViolation = z.infer<typeof AwsEc2NetworkInterfaceViolationSchema>

export const AwsEc2NetworkInterfaceViolationsSchema = z.array(AwsEc2NetworkInterfaceViolationSchema)

export type AwsEc2NetworkInterfaceViolations = z.infer<
  typeof AwsEc2NetworkInterfaceViolationsSchema
>

export const AwsEc2InstanceViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'The resource ID of the EC2 instance.' }),
      )
      .exactOptional(),
    AwsEc2NetworkInterfaceViolations: z
      .intersection(
        AwsEc2NetworkInterfaceViolationsSchema,
        z
          .any()
          .meta({
            description:
              'Violation detail for network interfaces associated with the EC2 instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Violation detail for an EC2 instance resource.' })

export type AwsEc2InstanceViolation = z.infer<typeof AwsEc2InstanceViolationSchema>

export const NetworkFirewallMissingFirewallViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z
          .any()
          .meta({
            description: "The ID of the Network Firewall or VPC resource that's in violation.",
          }),
      )
      .exactOptional(),
    VPC: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The resource ID of the VPC associated with a violating subnet.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'The Availability Zone of a violating subnet. ' }),
      )
      .exactOptional(),
    TargetViolationReason: z
      .intersection(
        TargetViolationReasonSchema,
        z
          .any()
          .meta({
            description: 'The reason the resource has this violation, if one is available. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Violation detail for Network Firewall for a subnet that doesn't have a Firewall Manager managed firewall in its VPC. ",
  })

export type NetworkFirewallMissingFirewallViolation = z.infer<
  typeof NetworkFirewallMissingFirewallViolationSchema
>

export const NetworkFirewallMissingSubnetViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z
          .any()
          .meta({
            description: "The ID of the Network Firewall or VPC resource that's in violation.",
          }),
      )
      .exactOptional(),
    VPC: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The resource ID of the VPC associated with a violating subnet.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'The Availability Zone of a violating subnet. ' }),
      )
      .exactOptional(),
    TargetViolationReason: z
      .intersection(
        TargetViolationReasonSchema,
        z
          .any()
          .meta({
            description: 'The reason the resource has this violation, if one is available. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Violation detail for Network Firewall for an Availability Zone that's missing the expected Firewall Manager managed subnet.",
  })

export type NetworkFirewallMissingSubnetViolation = z.infer<
  typeof NetworkFirewallMissingSubnetViolationSchema
>

export const NetworkFirewallMissingExpectedRTViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z
          .any()
          .meta({
            description: "The ID of the Network Firewall or VPC resource that's in violation.",
          }),
      )
      .exactOptional(),
    VPC: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The resource ID of the VPC associated with a violating subnet.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'The Availability Zone of a violating subnet. ' }),
      )
      .exactOptional(),
    CurrentRouteTable: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID of the current route table that's associated with the subnet, if one is available.",
          }),
      )
      .exactOptional(),
    ExpectedRouteTable: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The resource ID of the route table that should be associated with the subnet.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Violation detail for Network Firewall for a subnet that's not associated to the expected Firewall Manager managed route table.",
  })

export type NetworkFirewallMissingExpectedRTViolation = z.infer<
  typeof NetworkFirewallMissingExpectedRTViolationSchema
>

export const NetworkFirewallResourceNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(128)

export type NetworkFirewallResourceName = z.infer<typeof NetworkFirewallResourceNameSchema>

export const StatelessRuleGroupPrioritySchema = z.int().min(1).max(65535)

export type StatelessRuleGroupPriority = z.infer<typeof StatelessRuleGroupPrioritySchema>

export const StatelessRuleGroupSchema = z
  .object({
    RuleGroupName: z
      .intersection(
        NetworkFirewallResourceNameSchema,
        z.any().meta({ description: 'The name of the rule group.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The resource ID of the rule group.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        StatelessRuleGroupPrioritySchema,
        z
          .any()
          .meta({
            description:
              'The priority of the rule group. Network Firewall evaluates the stateless rule groups in a firewall policy starting from the lowest priority setting. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Network Firewall stateless rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  })

export type StatelessRuleGroup = z.infer<typeof StatelessRuleGroupSchema>

export const StatelessRuleGroupListSchema = z.array(StatelessRuleGroupSchema)

export type StatelessRuleGroupList = z.infer<typeof StatelessRuleGroupListSchema>

export const NetworkFirewallActionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .min(1)
  .max(128)

export type NetworkFirewallAction = z.infer<typeof NetworkFirewallActionSchema>

export const NetworkFirewallActionListSchema = z.array(NetworkFirewallActionSchema)

export type NetworkFirewallActionList = z.infer<typeof NetworkFirewallActionListSchema>

export const PriorityNumberSchema = z.int()

export type PriorityNumber = z.infer<typeof PriorityNumberSchema>

export const NetworkFirewallOverrideActionSchema = z.literal('DROP_TO_ALERT')

export type NetworkFirewallOverrideAction = z.infer<typeof NetworkFirewallOverrideActionSchema>

export const NetworkFirewallStatefulRuleGroupOverrideSchema = z
  .object({
    Action: z
      .intersection(
        NetworkFirewallOverrideActionSchema,
        z
          .any()
          .meta({
            description:
              'The action that changes the rule group from <code>DROP</code> to <code>ALERT</code>. This only applies to managed rule groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The setting that allows the policy owner to change the behavior of the rule group within a policy.',
  })

export type NetworkFirewallStatefulRuleGroupOverride = z.infer<
  typeof NetworkFirewallStatefulRuleGroupOverrideSchema
>

export const StatefulRuleGroupSchema = z
  .object({
    RuleGroupName: z
      .intersection(
        NetworkFirewallResourceNameSchema,
        z.any().meta({ description: 'The name of the rule group.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The resource ID of the rule group.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        PriorityNumberSchema,
        z
          .any()
          .meta({
            description:
              "<p>An integer setting that indicates the order in which to run the stateful rule groups in a single Network Firewall firewall policy. This setting only applies to firewall policies that specify the <code>STRICT_ORDER</code> rule order in the stateful engine options settings.</p> <p> Network Firewall evalutes each stateful rule group against a packet starting with the group that has the lowest priority setting. You must ensure that the priority settings are unique within each policy. For information about </p> <p> You can change the priority settings of your rule groups at any time. To make it easier to insert rule groups later, number them so there's a wide range in between, for example use 100, 200, and so on. </p>",
          }),
      )
      .exactOptional(),
    Override: z
      .intersection(
        NetworkFirewallStatefulRuleGroupOverrideSchema,
        z
          .any()
          .meta({
            description:
              'The action that allows the policy owner to override the behavior of the rule group within a policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Network Firewall stateful rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  })

export type StatefulRuleGroup = z.infer<typeof StatefulRuleGroupSchema>

export const StatefulRuleGroupListSchema = z.array(StatefulRuleGroupSchema)

export type StatefulRuleGroupList = z.infer<typeof StatefulRuleGroupListSchema>

export const RuleOrderSchema = z.enum(['STRICT_ORDER', 'DEFAULT_ACTION_ORDER'])

export type RuleOrder = z.infer<typeof RuleOrderSchema>

export const StatefulEngineOptionsSchema = z
  .object({
    RuleOrder: z
      .intersection(
        RuleOrderSchema,
        z
          .any()
          .meta({
            description:
              'Indicates how to manage the order of stateful rule evaluation for the policy. <code>DEFAULT_ACTION_ORDER</code> is the default behavior. Stateful rules are provided to the rule engine as Suricata compatible strings, and Suricata evaluates them based on certain settings. For more information, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html">Evaluation order for stateful rules</a> in the <i>Network Firewall Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration settings for the handling of the stateful rule groups in a Network Firewall firewall policy.',
  })

export type StatefulEngineOptions = z.infer<typeof StatefulEngineOptionsSchema>

export const NetworkFirewallPolicyDescriptionSchema = z
  .object({
    StatelessRuleGroups: z
      .intersection(
        StatelessRuleGroupListSchema,
        z
          .any()
          .meta({
            description:
              'The stateless rule groups that are used in the Network Firewall firewall policy. ',
          }),
      )
      .exactOptional(),
    StatelessDefaultActions: z
      .intersection(
        NetworkFirewallActionListSchema,
        z
          .any()
          .meta({
            description:
              "The actions to take on packets that don't match any of the stateless rule groups. ",
          }),
      )
      .exactOptional(),
    StatelessFragmentDefaultActions: z
      .intersection(
        NetworkFirewallActionListSchema,
        z
          .any()
          .meta({
            description:
              "The actions to take on packet fragments that don't match any of the stateless rule groups. ",
          }),
      )
      .exactOptional(),
    StatelessCustomActions: z
      .intersection(
        NetworkFirewallActionListSchema,
        z
          .any()
          .meta({
            description:
              'Names of custom actions that are available for use in the stateless default actions settings.',
          }),
      )
      .exactOptional(),
    StatefulRuleGroups: z
      .intersection(
        StatefulRuleGroupListSchema,
        z
          .any()
          .meta({
            description:
              'The stateful rule groups that are used in the Network Firewall firewall policy. ',
          }),
      )
      .exactOptional(),
    StatefulDefaultActions: z
      .intersection(
        NetworkFirewallActionListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default actions to take on a packet that doesn't match any stateful rules. The stateful default action is optional, and is only valid when using the strict rule order.</p> <p> Valid values of the stateful default action: </p> <ul> <li> <p>aws:drop_strict</p> </li> <li> <p>aws:drop_established</p> </li> <li> <p>aws:alert_strict</p> </li> <li> <p>aws:alert_established</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    StatefulEngineOptions: z
      .intersection(
        StatefulEngineOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Additional options governing how Network Firewall handles stateful rules. The stateful rule groups that you use in your policy must have stateful rule options settings that are compatible with these settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The definition of the Network Firewall firewall policy.' })

export type NetworkFirewallPolicyDescription = z.infer<
  typeof NetworkFirewallPolicyDescriptionSchema
>

export const NetworkFirewallPolicyModifiedViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z
          .any()
          .meta({
            description: "The ID of the Network Firewall or VPC resource that's in violation.",
          }),
      )
      .exactOptional(),
    CurrentPolicyDescription: z
      .intersection(
        NetworkFirewallPolicyDescriptionSchema,
        z
          .any()
          .meta({ description: "The policy that's currently in use in the individual account. " }),
      )
      .exactOptional(),
    ExpectedPolicyDescription: z
      .intersection(
        NetworkFirewallPolicyDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The policy that should be in use in the individual account in order to be compliant. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Violation detail for Network Firewall for a firewall policy that has a different <a>NetworkFirewallPolicyDescription</a> than is required by the Firewall Manager policy. ',
  })

export type NetworkFirewallPolicyModifiedViolation = z.infer<
  typeof NetworkFirewallPolicyModifiedViolationSchema
>

export const DestinationTypeSchema = z.enum(['IPV4', 'IPV6', 'PREFIX_LIST'])

export type DestinationType = z.infer<typeof DestinationTypeSchema>

export const TargetTypeSchema = z.enum([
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

export type TargetType = z.infer<typeof TargetTypeSchema>

export const RouteSchema = z
  .object({
    DestinationType: z
      .intersection(
        DestinationTypeSchema,
        z.any().meta({ description: 'The type of destination for the route.' }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(
        TargetTypeSchema,
        z.any().meta({ description: 'The type of target for the route.' }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'The destination of the route.' }),
      )
      .exactOptional(),
    Target: z
      .intersection(LengthBoundedStringSchema, z.any().meta({ description: "The route's target." }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a route in a route table.' })

export type Route = z.infer<typeof RouteSchema>

export const RoutesSchema = z.array(RouteSchema)

export type Routes = z.infer<typeof RoutesSchema>

export const LengthBoundedStringListSchema = z.array(LengthBoundedStringSchema)

export type LengthBoundedStringList = z.infer<typeof LengthBoundedStringListSchema>

export const ExpectedRouteSchema = z
  .object({
    IpV4Cidr: z
      .intersection(
        CIDRSchema,
        z.any().meta({ description: 'Information about the IPv4 CIDR block.' }),
      )
      .exactOptional(),
    PrefixListId: z
      .intersection(
        CIDRSchema,
        z.any().meta({ description: 'Information about the ID of the prefix list for the route.' }),
      )
      .exactOptional(),
    IpV6Cidr: z
      .intersection(
        CIDRSchema,
        z.any().meta({ description: 'Information about the IPv6 CIDR block.' }),
      )
      .exactOptional(),
    ContributingSubnets: z
      .intersection(
        ResourceIdListSchema,
        z.any().meta({ description: 'Information about the contributing subnets.' }),
      )
      .exactOptional(),
    AllowedTargets: z
      .intersection(
        LengthBoundedStringListSchema,
        z.any().meta({ description: 'Information about the allowed targets.' }),
      )
      .exactOptional(),
    RouteTableId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the route table ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the expected route in the route table.' })

export type ExpectedRoute = z.infer<typeof ExpectedRouteSchema>

export const ExpectedRoutesSchema = z.array(ExpectedRouteSchema)

export type ExpectedRoutes = z.infer<typeof ExpectedRoutesSchema>

export const NetworkFirewallInternetTrafficNotInspectedViolationSchema = z
  .object({
    SubnetId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The subnet ID.' }))
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'The subnet Availability Zone.' }),
      )
      .exactOptional(),
    RouteTableId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the route table ID.' }),
      )
      .exactOptional(),
    ViolatingRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The route or routes that are in violation.' }),
      )
      .exactOptional(),
    IsRouteTableUsedInDifferentAZ: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Information about whether the route table is used in another Availability Zone.',
          }),
      )
      .exactOptional(),
    CurrentFirewallSubnetRouteTable: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'Information about the subnet route table for the current firewall.',
          }),
      )
      .exactOptional(),
    ExpectedFirewallEndpoint: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The expected endpoint for the current firewall.' }),
      )
      .exactOptional(),
    FirewallSubnetId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The firewall subnet ID.' }))
      .exactOptional(),
    ExpectedFirewallSubnetRoutes: z
      .intersection(
        ExpectedRoutesSchema,
        z.any().meta({ description: 'The firewall subnet routes that are expected.' }),
      )
      .exactOptional(),
    ActualFirewallSubnetRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The actual firewall subnet routes.' }),
      )
      .exactOptional(),
    InternetGatewayId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The internet gateway ID.' }))
      .exactOptional(),
    CurrentInternetGatewayRouteTable: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The current route table for the internet gateway.' }),
      )
      .exactOptional(),
    ExpectedInternetGatewayRoutes: z
      .intersection(
        ExpectedRoutesSchema,
        z.any().meta({ description: 'The internet gateway routes that are expected.' }),
      )
      .exactOptional(),
    ActualInternetGatewayRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The actual internet gateway routes.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the VPC ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Violation detail for the subnet for which internet traffic that hasn't been inspected.",
  })

export type NetworkFirewallInternetTrafficNotInspectedViolation = z.infer<
  typeof NetworkFirewallInternetTrafficNotInspectedViolationSchema
>

export const NetworkFirewallInvalidRouteConfigurationViolationSchema = z
  .object({
    AffectedSubnets: z
      .intersection(
        ResourceIdListSchema,
        z.any().meta({ description: 'The subnets that are affected.' }),
      )
      .exactOptional(),
    RouteTableId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The route table ID.' }))
      .exactOptional(),
    IsRouteTableUsedInDifferentAZ: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Information about whether the route table is used in another Availability Zone.',
          }),
      )
      .exactOptional(),
    ViolatingRoute: z
      .intersection(RouteSchema, z.any().meta({ description: "The route that's in violation." }))
      .exactOptional(),
    CurrentFirewallSubnetRouteTable: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The subnet route table for the current firewall.' }),
      )
      .exactOptional(),
    ExpectedFirewallEndpoint: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: "The firewall endpoint that's expected." }),
      )
      .exactOptional(),
    ActualFirewallEndpoint: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The actual firewall endpoint.' }),
      )
      .exactOptional(),
    ExpectedFirewallSubnetId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The expected subnet ID for the firewall.' }),
      )
      .exactOptional(),
    ActualFirewallSubnetId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The actual subnet ID for the firewall.' }),
      )
      .exactOptional(),
    ExpectedFirewallSubnetRoutes: z
      .intersection(
        ExpectedRoutesSchema,
        z.any().meta({ description: 'The firewall subnet routes that are expected.' }),
      )
      .exactOptional(),
    ActualFirewallSubnetRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The actual firewall subnet routes that are expected.' }),
      )
      .exactOptional(),
    InternetGatewayId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The internet gateway ID.' }))
      .exactOptional(),
    CurrentInternetGatewayRouteTable: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The route table for the current internet gateway.' }),
      )
      .exactOptional(),
    ExpectedInternetGatewayRoutes: z
      .intersection(
        ExpectedRoutesSchema,
        z.any().meta({ description: 'The expected routes for the internet gateway.' }),
      )
      .exactOptional(),
    ActualInternetGatewayRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The actual internet gateway routes.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the VPC ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Violation detail for the improperly configured subnet route. It's possible there is a missing route table route, or a configuration that causes traffic to cross an Availability Zone boundary.",
  })

export type NetworkFirewallInvalidRouteConfigurationViolation = z.infer<
  typeof NetworkFirewallInvalidRouteConfigurationViolationSchema
>

export const NetworkFirewallBlackHoleRouteDetectedViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'The subnet that has an inactive state.' }),
      )
      .exactOptional(),
    RouteTableId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the route table ID.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the VPC ID.' }),
      )
      .exactOptional(),
    ViolatingRoutes: z
      .intersection(
        RoutesSchema,
        z
          .any()
          .meta({ description: 'Information about the route or routes that are in violation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Violation detail for an internet gateway route with an inactive state in the customer subnet route table or Network Firewall subnet route table.',
  })

export type NetworkFirewallBlackHoleRouteDetectedViolation = z.infer<
  typeof NetworkFirewallBlackHoleRouteDetectedViolationSchema
>

export const NetworkFirewallUnexpectedFirewallRoutesViolationSchema = z
  .object({
    FirewallSubnetId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The subnet ID for the firewall.' }),
      )
      .exactOptional(),
    ViolatingRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The routes that are in violation.' }),
      )
      .exactOptional(),
    RouteTableId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the route table.' }))
      .exactOptional(),
    FirewallEndpoint: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The endpoint of the firewall.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the VPC ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Violation detail for an unexpected route that's present in a route table.",
  })

export type NetworkFirewallUnexpectedFirewallRoutesViolation = z.infer<
  typeof NetworkFirewallUnexpectedFirewallRoutesViolationSchema
>

export const NetworkFirewallUnexpectedGatewayRoutesViolationSchema = z
  .object({
    GatewayId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the gateway ID.' }),
      )
      .exactOptional(),
    ViolatingRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The routes that are in violation.' }),
      )
      .exactOptional(),
    RouteTableId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the route table.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the VPC ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Violation detail for an unexpected gateway route that’s present in a route table.',
  })

export type NetworkFirewallUnexpectedGatewayRoutesViolation = z.infer<
  typeof NetworkFirewallUnexpectedGatewayRoutesViolationSchema
>

export const NetworkFirewallMissingExpectedRoutesViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'The target of the violation.' }),
      )
      .exactOptional(),
    ExpectedRoutes: z
      .intersection(ExpectedRoutesSchema, z.any().meta({ description: 'The expected routes.' }))
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the VPC ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Violation detail for an expected route missing in Network Firewall.' })

export type NetworkFirewallMissingExpectedRoutesViolation = z.infer<
  typeof NetworkFirewallMissingExpectedRoutesViolationSchema
>

export const DnsRuleGroupPrioritySchema = z.int().min(0).max(10000)

export type DnsRuleGroupPriority = z.infer<typeof DnsRuleGroupPrioritySchema>

export const DnsRuleGroupPrioritiesSchema = z.array(DnsRuleGroupPrioritySchema)

export type DnsRuleGroupPriorities = z.infer<typeof DnsRuleGroupPrioritiesSchema>

export const DnsRuleGroupPriorityConflictViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'Information about the VPC ID. ' }),
      )
      .exactOptional(),
    ViolationTargetDescription: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              "A description of the violation that specifies the VPC and the rule group that's already associated with it.",
          }),
      )
      .exactOptional(),
    ConflictingPriority: z
      .intersection(
        DnsRuleGroupPrioritySchema,
        z.any().meta({ description: 'The priority setting of the two conflicting rule groups.' }),
      )
      .exactOptional(),
    ConflictingPolicyId: z
      .intersection(
        PolicyIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the Firewall Manager DNS Firewall policy that was already applied to the VPC. This policy contains the rule group that's already associated with the VPC. ",
          }),
      )
      .exactOptional(),
    UnavailablePriorities: z
      .intersection(
        DnsRuleGroupPrioritiesSchema,
        z
          .any()
          .meta({
            description:
              "The priorities of rule groups that are already associated with the VPC. To retry your operation, choose priority settings that aren't in this list for the rule groups in your new DNS Firewall policy. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
  })

export type DnsRuleGroupPriorityConflictViolation = z.infer<
  typeof DnsRuleGroupPriorityConflictViolationSchema
>

export const DnsDuplicateRuleGroupViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'Information about the VPC ID. ' }),
      )
      .exactOptional(),
    ViolationTargetDescription: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description: 'A description of the violation that specifies the rule group and VPC.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A DNS Firewall rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
  })

export type DnsDuplicateRuleGroupViolation = z.infer<typeof DnsDuplicateRuleGroupViolationSchema>

export const BasicIntegerSchema = z.int().min(-2147483648).max(2147483647)

export type BasicInteger = z.infer<typeof BasicIntegerSchema>

export const DnsRuleGroupLimitExceededViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z.any().meta({ description: 'Information about the VPC ID. ' }),
      )
      .exactOptional(),
    ViolationTargetDescription: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description: 'A description of the violation that specifies the rule group and VPC.',
          }),
      )
      .exactOptional(),
    NumberOfRuleGroupsAlreadyAssociated: z
      .intersection(
        BasicIntegerSchema,
        z
          .any()
          .meta({ description: 'The number of rule groups currently associated with the VPC. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The VPC that Firewall Manager was applying a DNS Fireall policy to reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed due to the limit. ',
  })

export type DnsRuleGroupLimitExceededViolation = z.infer<
  typeof DnsRuleGroupLimitExceededViolationSchema
>

export const ActionTargetSchema = z
  .object({
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the remediation target.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of the remediation action target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a remediation action target.' })

export type ActionTarget = z.infer<typeof ActionTargetSchema>

export const EC2CreateRouteActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of CreateRoute action in Amazon EC2.' }),
      )
      .exactOptional(),
    DestinationCidrBlock: z
      .intersection(
        CIDRSchema,
        z
          .any()
          .meta({
            description:
              'Information about the IPv4 CIDR address block used for the destination match.',
          }),
      )
      .exactOptional(),
    DestinationPrefixListId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'Information about the ID of a prefix list used for the destination match.',
          }),
      )
      .exactOptional(),
    DestinationIpv6CidrBlock: z
      .intersection(
        CIDRSchema,
        z.any().meta({ description: 'Information about the IPv6 CIDR block destination.' }),
      )
      .exactOptional(),
    VpcEndpointId: z
      .intersection(
        ActionTargetSchema,
        z
          .any()
          .meta({
            description:
              'Information about the ID of a VPC endpoint. Supported for Gateway Load Balancer endpoints only.',
          }),
      )
      .exactOptional(),
    GatewayId: z
      .intersection(
        ActionTargetSchema,
        z
          .any()
          .meta({
            description:
              'Information about the ID of an internet gateway or virtual private gateway attached to your VPC.',
          }),
      )
      .exactOptional(),
    RouteTableId: z.intersection(
      ActionTargetSchema,
      z.any().meta({ description: 'Information about the ID of the route table for the route.' }),
    ),
  })
  .meta({ description: 'Information about the CreateRoute action in Amazon EC2.' })

export type EC2CreateRouteAction = z.infer<typeof EC2CreateRouteActionSchema>

export const EC2ReplaceRouteActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of the ReplaceRoute action in Amazon EC2.' }),
      )
      .exactOptional(),
    DestinationCidrBlock: z
      .intersection(
        CIDRSchema,
        z
          .any()
          .meta({
            description:
              'Information about the IPv4 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
          }),
      )
      .exactOptional(),
    DestinationPrefixListId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the ID of the prefix list for the route.' }),
      )
      .exactOptional(),
    DestinationIpv6CidrBlock: z
      .intersection(
        CIDRSchema,
        z
          .any()
          .meta({
            description:
              'Information about the IPv6 CIDR address block used for the destination match. The value that you provide must match the CIDR of an existing route in the table.',
          }),
      )
      .exactOptional(),
    GatewayId: z
      .intersection(
        ActionTargetSchema,
        z
          .any()
          .meta({
            description:
              'Information about the ID of an internet gateway or virtual private gateway.',
          }),
      )
      .exactOptional(),
    RouteTableId: z.intersection(
      ActionTargetSchema,
      z.any().meta({ description: 'Information about the ID of the route table.' }),
    ),
  })
  .meta({ description: 'Information about the ReplaceRoute action in Amazon EC2.' })

export type EC2ReplaceRouteAction = z.infer<typeof EC2ReplaceRouteActionSchema>

export const EC2DeleteRouteActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of the DeleteRoute action.' }),
      )
      .exactOptional(),
    DestinationCidrBlock: z
      .intersection(
        CIDRSchema,
        z
          .any()
          .meta({
            description:
              'Information about the IPv4 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
          }),
      )
      .exactOptional(),
    DestinationPrefixListId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'Information about the ID of the prefix list for the route.' }),
      )
      .exactOptional(),
    DestinationIpv6CidrBlock: z
      .intersection(
        CIDRSchema,
        z
          .any()
          .meta({
            description:
              'Information about the IPv6 CIDR range for the route. The value you specify must match the CIDR for the route exactly.',
          }),
      )
      .exactOptional(),
    RouteTableId: z.intersection(
      ActionTargetSchema,
      z.any().meta({ description: 'Information about the ID of the route table.' }),
    ),
  })
  .meta({ description: 'Information about the DeleteRoute action in Amazon EC2.' })

export type EC2DeleteRouteAction = z.infer<typeof EC2DeleteRouteActionSchema>

export const EC2CopyRouteTableActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the copied EC2 route table that is associated with the remediation action.',
          }),
      )
      .exactOptional(),
    VpcId: z.intersection(
      ActionTargetSchema,
      z
        .any()
        .meta({
          description:
            'The VPC ID of the copied EC2 route table that is associated with the remediation action.',
        }),
    ),
    RouteTableId: z.intersection(
      ActionTargetSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the copied EC2 route table that is associated with the remediation action.',
        }),
    ),
  })
  .meta({ description: 'An action that copies the EC2 route table for use in remediation.' })

export type EC2CopyRouteTableAction = z.infer<typeof EC2CopyRouteTableActionSchema>

export const EC2ReplaceRouteTableAssociationActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description: 'A description of the ReplaceRouteTableAssociation action in Amazon EC2.',
          }),
      )
      .exactOptional(),
    AssociationId: z.intersection(
      ActionTargetSchema,
      z.any().meta({ description: 'Information about the association ID.' }),
    ),
    RouteTableId: z.intersection(
      ActionTargetSchema,
      z
        .any()
        .meta({
          description:
            'Information about the ID of the new route table to associate with the subnet.',
        }),
    ),
  })
  .meta({ description: 'Information about the ReplaceRouteTableAssociation action in Amazon EC2.' })

export type EC2ReplaceRouteTableAssociationAction = z.infer<
  typeof EC2ReplaceRouteTableAssociationActionSchema
>

export const EC2AssociateRouteTableActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the EC2 route table that is associated with the remediation action.',
          }),
      )
      .exactOptional(),
    RouteTableId: z.intersection(
      ActionTargetSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the EC2 route table that is associated with the remediation action.',
        }),
    ),
    SubnetId: z
      .intersection(
        ActionTargetSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the subnet for the EC2 route table that is associated with the remediation action.',
          }),
      )
      .exactOptional(),
    GatewayId: z
      .intersection(
        ActionTargetSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the gateway to be used with the EC2 route table that is associated with the remediation action.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The action of associating an EC2 resource, such as a subnet or internet gateway, with a route table.',
  })

export type EC2AssociateRouteTableAction = z.infer<typeof EC2AssociateRouteTableActionSchema>

export const EC2CreateRouteTableActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of the CreateRouteTable action.' }),
      )
      .exactOptional(),
    VpcId: z.intersection(
      ActionTargetSchema,
      z.any().meta({ description: 'Information about the ID of a VPC.' }),
    ),
  })
  .meta({ description: 'Information about the CreateRouteTable action in Amazon EC2.' })

export type EC2CreateRouteTableAction = z.infer<typeof EC2CreateRouteTableActionSchema>

export const FMSPolicyUpdateFirewallCreationConfigActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'Describes the remedial action.' }),
      )
      .exactOptional(),
    FirewallCreationConfig: z
      .intersection(
        ManagedServiceDataSchema,
        z
          .any()
          .meta({
            description:
              'A <code>FirewallCreationConfig</code> that you can copy into your current policy\'s <a href="https://docs.aws.amazon.com/fms/2018-01-01/APIReference/API_SecurityServicePolicyData.html">SecurityServiceData</a> in order to remedy scope violations.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about the actions that you can take to remediate scope violations caused by your policy's <code>FirewallCreationConfig</code>. <code>FirewallCreationConfig</code> is an optional configuration that you can use to choose which Availability Zones Firewall Manager creates Network Firewall endpoints in.",
  })

export type FMSPolicyUpdateFirewallCreationConfigAction = z.infer<
  typeof FMSPolicyUpdateFirewallCreationConfigActionSchema
>

export const RemediationActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of a remediation action.' }),
      )
      .exactOptional(),
    EC2CreateRouteAction: z
      .intersection(
        EC2CreateRouteActionSchema,
        z
          .any()
          .meta({ description: 'Information about the CreateRoute action in the Amazon EC2 API.' }),
      )
      .exactOptional(),
    EC2ReplaceRouteAction: z
      .intersection(
        EC2ReplaceRouteActionSchema,
        z
          .any()
          .meta({
            description: 'Information about the ReplaceRoute action in the Amazon EC2 API.',
          }),
      )
      .exactOptional(),
    EC2DeleteRouteAction: z
      .intersection(
        EC2DeleteRouteActionSchema,
        z
          .any()
          .meta({ description: 'Information about the DeleteRoute action in the Amazon EC2 API.' }),
      )
      .exactOptional(),
    EC2CopyRouteTableAction: z
      .intersection(
        EC2CopyRouteTableActionSchema,
        z
          .any()
          .meta({
            description: 'Information about the CopyRouteTable action in the Amazon EC2 API.',
          }),
      )
      .exactOptional(),
    EC2ReplaceRouteTableAssociationAction: z
      .intersection(
        EC2ReplaceRouteTableAssociationActionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the ReplaceRouteTableAssociation action in the Amazon EC2 API.',
          }),
      )
      .exactOptional(),
    EC2AssociateRouteTableAction: z
      .intersection(
        EC2AssociateRouteTableActionSchema,
        z
          .any()
          .meta({
            description: 'Information about the AssociateRouteTable action in the Amazon EC2 API.',
          }),
      )
      .exactOptional(),
    EC2CreateRouteTableAction: z
      .intersection(
        EC2CreateRouteTableActionSchema,
        z
          .any()
          .meta({
            description: 'Information about the CreateRouteTable action in the Amazon EC2 API.',
          }),
      )
      .exactOptional(),
    FMSPolicyUpdateFirewallCreationConfigAction: z
      .intersection(
        FMSPolicyUpdateFirewallCreationConfigActionSchema,
        z
          .any()
          .meta({
            description: 'The remedial action to take when updating a firewall configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about an individual action you can take to remediate a violation.',
  })

export type RemediationAction = z.infer<typeof RemediationActionSchema>

export const RemediationActionWithOrderSchema = z
  .object({
    RemediationAction: z
      .intersection(
        RemediationActionSchema,
        z
          .any()
          .meta({
            description: 'Information about an action you can take to remediate a violation.',
          }),
      )
      .exactOptional(),
    Order: z
      .intersection(
        BasicIntegerSchema,
        z.any().meta({ description: 'The order of the remediation actions in the list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An ordered list of actions you can take to remediate a violation.' })

export type RemediationActionWithOrder = z.infer<typeof RemediationActionWithOrderSchema>

export const OrderedRemediationActionsSchema = z.array(RemediationActionWithOrderSchema)

export type OrderedRemediationActions = z.infer<typeof OrderedRemediationActionsSchema>

export const PossibleRemediationActionSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of the list of remediation actions.' }),
      )
      .exactOptional(),
    OrderedRemediationActions: z.intersection(
      OrderedRemediationActionsSchema,
      z.any().meta({ description: 'The ordered list of remediation actions.' }),
    ),
    IsDefaultAction: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Information about whether an action is taken by default.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of remediation actions.' })

export type PossibleRemediationAction = z.infer<typeof PossibleRemediationActionSchema>

export const PossibleRemediationActionListSchema = z.array(PossibleRemediationActionSchema)

export type PossibleRemediationActionList = z.infer<typeof PossibleRemediationActionListSchema>

export const PossibleRemediationActionsSchema = z
  .object({
    Description: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'A description of the possible remediation actions list.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        PossibleRemediationActionListSchema,
        z.any().meta({ description: 'Information about the actions.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
  })

export type PossibleRemediationActions = z.infer<typeof PossibleRemediationActionsSchema>

export const FirewallSubnetIsOutOfScopeViolationSchema = z
  .object({
    FirewallSubnetId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the firewall subnet that violates the policy scope.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The VPC ID of the firewall subnet that violates the policy scope.',
          }),
      )
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone of the firewall subnet that violates the policy scope.',
          }),
      )
      .exactOptional(),
    SubnetAvailabilityZoneId: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone ID of the firewall subnet that violates the policy scope.',
          }),
      )
      .exactOptional(),
    VpcEndpointId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The VPC endpoint ID of the firewall subnet that violates the policy scope.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about the firewall subnet that violates the policy scope.',
  })

export type FirewallSubnetIsOutOfScopeViolation = z.infer<
  typeof FirewallSubnetIsOutOfScopeViolationSchema
>

export const RouteHasOutOfScopeEndpointViolationSchema = z
  .object({
    SubnetId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the subnet associated with the route that violates the policy scope.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The VPC ID of the route that violates the policy scope.' }),
      )
      .exactOptional(),
    RouteTableId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the route table.' }))
      .exactOptional(),
    ViolatingRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The list of routes that violate the route table.' }),
      )
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: "The subnet's Availability Zone." }),
      )
      .exactOptional(),
    SubnetAvailabilityZoneId: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: "The ID of the subnet's Availability Zone." }),
      )
      .exactOptional(),
    CurrentFirewallSubnetRouteTable: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The route table associated with the current firewall subnet.' }),
      )
      .exactOptional(),
    FirewallSubnetId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the firewall subnet.' }),
      )
      .exactOptional(),
    FirewallSubnetRoutes: z
      .intersection(
        RoutesSchema,
        z.any().meta({ description: 'The list of firewall subnet routes.' }),
      )
      .exactOptional(),
    InternetGatewayId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The ID of the Internet Gateway.' }),
      )
      .exactOptional(),
    CurrentInternetGatewayRouteTable: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The current route table associated with the Internet Gateway.' }),
      )
      .exactOptional(),
    InternetGatewayRoutes: z
      .intersection(
        RoutesSchema,
        z
          .any()
          .meta({
            description: 'The routes in the route table associated with the Internet Gateway.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains details about the route endpoint that violates the policy scope.',
  })

export type RouteHasOutOfScopeEndpointViolation = z.infer<
  typeof RouteHasOutOfScopeEndpointViolationSchema
>

export const ThirdPartyFirewallMissingFirewallViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z
          .any()
          .meta({
            description: "The ID of the third-party firewall that's causing the violation.",
          }),
      )
      .exactOptional(),
    VPC: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The resource ID of the VPC associated with a third-party firewall.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              "The Availability Zone of the third-party firewall that's causing the violation.",
          }),
      )
      .exactOptional(),
    TargetViolationReason: z
      .intersection(
        TargetViolationReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason the resource is causing this violation, if a reason is available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The violation details about a third-party firewall's subnet that doesn't have a Firewall Manager managed firewall in its VPC.",
  })

export type ThirdPartyFirewallMissingFirewallViolation = z.infer<
  typeof ThirdPartyFirewallMissingFirewallViolationSchema
>

export const ThirdPartyFirewallMissingSubnetViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the third-party firewall or VPC resource that's causing the violation.",
          }),
      )
      .exactOptional(),
    VPC: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID of the VPC associated with a subnet that's causing the violation.",
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({ description: "The Availability Zone of a subnet that's causing the violation." }),
      )
      .exactOptional(),
    TargetViolationReason: z
      .intersection(
        TargetViolationReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason the resource is causing the violation, if a reason is available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The violation details for a third-party firewall for an Availability Zone that's missing the Firewall Manager managed subnet.",
  })

export type ThirdPartyFirewallMissingSubnetViolation = z.infer<
  typeof ThirdPartyFirewallMissingSubnetViolationSchema
>

export const ThirdPartyFirewallMissingExpectedRouteTableViolationSchema = z
  .object({
    ViolationTarget: z
      .intersection(
        ViolationTargetSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the third-party firewall or VPC resource that's causing the violation.",
          }),
      )
      .exactOptional(),
    VPC: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID of the VPC associated with a fireawll subnet that's causing the violation.",
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({
            description:
              "The Availability Zone of the firewall subnet that's causing the violation.",
          }),
      )
      .exactOptional(),
    CurrentRouteTable: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "The resource ID of the current route table that's associated with the subnet, if one is available.",
          }),
      )
      .exactOptional(),
    ExpectedRouteTable: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The resource ID of the route table that should be associated with the subnet.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The violation details for a third-party firewall that's not associated with an Firewall Manager managed route table.",
  })

export type ThirdPartyFirewallMissingExpectedRouteTableViolation = z.infer<
  typeof ThirdPartyFirewallMissingExpectedRouteTableViolationSchema
>

export const FirewallSubnetMissingVPCEndpointViolationSchema = z
  .object({
    FirewallSubnetId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the firewall that this VPC endpoint is associated with.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The resource ID of the VPC associated with the deleted VPC subnet.',
          }),
      )
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        LengthBoundedStringSchema,
        z
          .any()
          .meta({ description: 'The name of the Availability Zone of the deleted VPC subnet.' }),
      )
      .exactOptional(),
    SubnetAvailabilityZoneId: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'The ID of the Availability Zone of the deleted VPC subnet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The violation details for a firewall subnet's VPC endpoint that's deleted or missing.",
  })

export type FirewallSubnetMissingVPCEndpointViolation = z.infer<
  typeof FirewallSubnetMissingVPCEndpointViolationSchema
>

export const ResourceViolationSchema = z
  .object({
    AwsVPCSecurityGroupViolation: z
      .intersection(
        AwsVPCSecurityGroupViolationSchema,
        z.any().meta({ description: 'Violation detail for security groups.' }),
      )
      .exactOptional(),
    AwsEc2NetworkInterfaceViolation: z
      .intersection(
        AwsEc2NetworkInterfaceViolationSchema,
        z.any().meta({ description: 'Violation detail for a network interface.' }),
      )
      .exactOptional(),
    AwsEc2InstanceViolation: z
      .intersection(
        AwsEc2InstanceViolationSchema,
        z.any().meta({ description: 'Violation detail for an EC2 instance.' }),
      )
      .exactOptional(),
    NetworkFirewallMissingFirewallViolation: z
      .intersection(
        NetworkFirewallMissingFirewallViolationSchema,
        z
          .any()
          .meta({
            description:
              'Violation detail for an Network Firewall policy that indicates that a subnet has no Firewall Manager managed firewall in its VPC. ',
          }),
      )
      .exactOptional(),
    NetworkFirewallMissingSubnetViolation: z
      .intersection(
        NetworkFirewallMissingSubnetViolationSchema,
        z
          .any()
          .meta({
            description:
              'Violation detail for an Network Firewall policy that indicates that an Availability Zone is missing the expected Firewall Manager managed subnet.',
          }),
      )
      .exactOptional(),
    NetworkFirewallMissingExpectedRTViolation: z
      .intersection(
        NetworkFirewallMissingExpectedRTViolationSchema,
        z
          .any()
          .meta({
            description:
              'Violation detail for an Network Firewall policy that indicates that a subnet is not associated with the expected Firewall Manager managed route table. ',
          }),
      )
      .exactOptional(),
    NetworkFirewallPolicyModifiedViolation: z
      .intersection(
        NetworkFirewallPolicyModifiedViolationSchema,
        z
          .any()
          .meta({
            description:
              'Violation detail for an Network Firewall policy that indicates that a firewall policy in an individual account has been modified in a way that makes it noncompliant. For example, the individual account owner might have deleted a rule group, changed the priority of a stateless rule group, or changed a policy default action.',
          }),
      )
      .exactOptional(),
    NetworkFirewallInternetTrafficNotInspectedViolation: z
      .intersection(
        NetworkFirewallInternetTrafficNotInspectedViolationSchema,
        z
          .any()
          .meta({
            description:
              "Violation detail for the subnet for which internet traffic hasn't been inspected.",
          }),
      )
      .exactOptional(),
    NetworkFirewallInvalidRouteConfigurationViolation: z
      .intersection(
        NetworkFirewallInvalidRouteConfigurationViolationSchema,
        z.any().meta({ description: 'The route configuration is invalid.' }),
      )
      .exactOptional(),
    NetworkFirewallBlackHoleRouteDetectedViolation:
      NetworkFirewallBlackHoleRouteDetectedViolationSchema.exactOptional(),
    NetworkFirewallUnexpectedFirewallRoutesViolation: z
      .intersection(
        NetworkFirewallUnexpectedFirewallRoutesViolationSchema,
        z.any().meta({ description: "There's an unexpected firewall route." }),
      )
      .exactOptional(),
    NetworkFirewallUnexpectedGatewayRoutesViolation: z
      .intersection(
        NetworkFirewallUnexpectedGatewayRoutesViolationSchema,
        z.any().meta({ description: "There's an unexpected gateway route." }),
      )
      .exactOptional(),
    NetworkFirewallMissingExpectedRoutesViolation: z
      .intersection(
        NetworkFirewallMissingExpectedRoutesViolationSchema,
        z.any().meta({ description: 'Expected routes are missing from Network Firewall.' }),
      )
      .exactOptional(),
    DnsRuleGroupPriorityConflictViolation: z
      .intersection(
        DnsRuleGroupPriorityConflictViolationSchema,
        z
          .any()
          .meta({
            description:
              "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
          }),
      )
      .exactOptional(),
    DnsDuplicateRuleGroupViolation: z
      .intersection(
        DnsDuplicateRuleGroupViolationSchema,
        z
          .any()
          .meta({
            description:
              "Violation detail for a DNS Firewall policy that indicates that a rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
          }),
      )
      .exactOptional(),
    DnsRuleGroupLimitExceededViolation: z
      .intersection(
        DnsRuleGroupLimitExceededViolationSchema,
        z
          .any()
          .meta({
            description:
              'Violation detail for a DNS Firewall policy that indicates that the VPC reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed. ',
          }),
      )
      .exactOptional(),
    PossibleRemediationActions: z
      .intersection(
        PossibleRemediationActionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
          }),
      )
      .exactOptional(),
    FirewallSubnetIsOutOfScopeViolation: z
      .intersection(
        FirewallSubnetIsOutOfScopeViolationSchema,
        z
          .any()
          .meta({
            description:
              'Contains details about the firewall subnet that violates the policy scope.',
          }),
      )
      .exactOptional(),
    RouteHasOutOfScopeEndpointViolation: z
      .intersection(
        RouteHasOutOfScopeEndpointViolationSchema,
        z
          .any()
          .meta({
            description:
              'Contains details about the route endpoint that violates the policy scope.',
          }),
      )
      .exactOptional(),
    ThirdPartyFirewallMissingFirewallViolation: z
      .intersection(
        ThirdPartyFirewallMissingFirewallViolationSchema,
        z
          .any()
          .meta({
            description: "The violation details for a third-party firewall that's been deleted.",
          }),
      )
      .exactOptional(),
    ThirdPartyFirewallMissingSubnetViolation: z
      .intersection(
        ThirdPartyFirewallMissingSubnetViolationSchema,
        z
          .any()
          .meta({
            description:
              "The violation details for a third-party firewall's subnet that's been deleted.",
          }),
      )
      .exactOptional(),
    ThirdPartyFirewallMissingExpectedRouteTableViolation: z
      .intersection(
        ThirdPartyFirewallMissingExpectedRouteTableViolationSchema,
        z
          .any()
          .meta({
            description:
              'The violation details for a third-party firewall that has the Firewall Manager managed route table that was associated with the third-party firewall has been deleted.',
          }),
      )
      .exactOptional(),
    FirewallSubnetMissingVPCEndpointViolation: z
      .intersection(
        FirewallSubnetMissingVPCEndpointViolationSchema,
        z
          .any()
          .meta({
            description:
              "The violation details for a third-party firewall's VPC endpoint subnet that was deleted.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Violation detail based on resource type.' })

export type ResourceViolation = z.infer<typeof ResourceViolationSchema>

export const ResourceViolationsSchema = z.array(ResourceViolationSchema)

export type ResourceViolations = z.infer<typeof ResourceViolationsSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive. ',
        }),
    ),
  })
  .meta({
    description:
      'A collection of key:value pairs associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const ViolationDetailSchema = z
  .object({
    PolicyId: z.intersection(
      PolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Firewall Manager policy that the violation details were requested for.',
        }),
    ),
    MemberAccount: z.intersection(
      AWSAccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account that the violation details were requested for.',
        }),
    ),
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({ description: 'The resource ID that the violation details were requested for.' }),
    ),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({ description: 'The resource type that the violation details were requested for.' }),
    ),
    ResourceViolations: z.intersection(
      ResourceViolationsSchema,
      z.any().meta({ description: 'List of violations for the requested resource.' }),
    ),
    ResourceTags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'The <code>ResourceTag</code> objects associated with the resource.',
          }),
      )
      .exactOptional(),
    ResourceDescription: z
      .intersection(
        LengthBoundedStringSchema,
        z.any().meta({ description: 'Brief description for the requested resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.',
  })

export type ViolationDetail = z.infer<typeof ViolationDetailSchema>

export const GetViolationDetailsResponseSchema = z.object({
  ViolationDetail: z
    .intersection(
      ViolationDetailSchema,
      z.any().meta({ description: 'Violation detail for a resource.' }),
    )
    .exactOptional(),
})

export type GetViolationDetailsResponse = z.infer<typeof GetViolationDetailsResponseSchema>

export const GetViolationDetailsRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Firewall Manager policy that you want the details for. This currently only supports security group content audit policies.',
      }),
  ),
  MemberAccount: z.intersection(
    AWSAccountIdSchema,
    z
      .any()
      .meta({ description: 'The Amazon Web Services account ID that you want the details for.' }),
  ),
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The ID of the resource that has violations.' }),
  ),
  ResourceType: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          'The resource type. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. Supported resource types are: <code>AWS::EC2::Instance</code>, <code>AWS::EC2::NetworkInterface</code>, <code>AWS::EC2::SecurityGroup</code>, <code>AWS::NetworkFirewall::FirewallPolicy</code>, and <code>AWS::EC2::Subnet</code>. ',
      }),
  ),
})

export type GetViolationDetailsRequest = z.infer<typeof GetViolationDetailsRequestSchema>

export const AdminAccountSummarySchema = z
  .object({
    AdminAccount: z
      .intersection(
        AWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Web Services account ID of the Firewall Manager administrator's account.",
          }),
      )
      .exactOptional(),
    DefaultAdmin: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that indicates if the administrator is the default administrator. If true, then this is the default administrator account. The default administrator can manage third-party firewalls and has full administrative scope. There is only one default administrator account per organization. For information about Firewall Manager default administrator accounts, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OrganizationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the request to onboard a member account as an Firewall Manager administator.</p> <ul> <li> <p> <code>ONBOARDING</code> - The account is onboarding to Firewall Manager as an administrator.</p> </li> <li> <p> <code>ONBOARDING_COMPLETE</code> - Firewall Manager The account is onboarded to Firewall Manager as an administrator, and can perform actions on the resources defined in their <a>AdminScope</a>.</p> </li> <li> <p> <code>OFFBOARDING</code> - The account is being removed as an Firewall Manager administrator.</p> </li> <li> <p> <code>OFFBOARDING_COMPLETE</code> - The account has been removed as an Firewall Manager administrator.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains high level information about the Firewall Manager administrator account.',
  })

export type AdminAccountSummary = z.infer<typeof AdminAccountSummarySchema>

export const AdminAccountSummaryListSchema = z.array(AdminAccountSummarySchema)

export type AdminAccountSummaryList = z.infer<typeof AdminAccountSummaryListSchema>

export const ListAdminAccountsForOrganizationResponseSchema = z.object({
  AdminAccounts: z
    .intersection(
      AdminAccountSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of Firewall Manager administrator accounts within the organization that were onboarded as administrators by <a>AssociateAdminAccount</a> or <a>PutAdminAccount</a>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListAdminAccountsForOrganizationResponse = z.infer<
  typeof ListAdminAccountsForOrganizationResponseSchema
>

export const ListAdminAccountsForOrganizationRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListAdminAccountsForOrganizationRequest = z.infer<
  typeof ListAdminAccountsForOrganizationRequestSchema
>

export const ListAdminsManagingAccountResponseSchema = z.object({
  AdminAccounts: z
    .intersection(
      AccountIdListSchema,
      z
        .any()
        .meta({
          description:
            'The list of accounts who manage member accounts within their <a>AdminScope</a>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListAdminsManagingAccountResponse = z.infer<
  typeof ListAdminsManagingAccountResponseSchema
>

export const ListAdminsManagingAccountRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListAdminsManagingAccountRequest = z.infer<
  typeof ListAdminsManagingAccountRequestSchema
>

export const AppsListDataSummarySchema = z
  .object({
    ListArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the applications list.' }),
      )
      .exactOptional(),
    ListId: z
      .intersection(ListIdSchema, z.any().meta({ description: 'The ID of the applications list.' }))
      .exactOptional(),
    ListName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the applications list.' }),
      )
      .exactOptional(),
    AppsList: z
      .intersection(
        AppsListSchema,
        z
          .any()
          .meta({
            description:
              'An array of <code>App</code> objects in the Firewall Manager applications list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the Firewall Manager applications list.' })

export type AppsListDataSummary = z.infer<typeof AppsListDataSummarySchema>

export const AppsListsDataSchema = z.array(AppsListDataSummarySchema)

export type AppsListsData = z.infer<typeof AppsListsDataSchema>

export const ListAppsListsResponseSchema = z.object({
  AppsLists: z
    .intersection(
      AppsListsDataSchema,
      z.any().meta({ description: 'An array of <code>AppsListDataSummary</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListAppsListsResponse = z.infer<typeof ListAppsListsResponseSchema>

export const ListAppsListsRequestSchema = z.object({
  DefaultLists: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
        }),
    )
    .exactOptional(),
  MaxResults: z.intersection(
    PaginationMaxResultsSchema,
    z
      .any()
      .meta({
        description:
          "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
      }),
  ),
})

export type ListAppsListsRequest = z.infer<typeof ListAppsListsRequestSchema>

export const PolicyComplianceStatusTypeSchema = z.enum(['COMPLIANT', 'NON_COMPLIANT'])

export type PolicyComplianceStatusType = z.infer<typeof PolicyComplianceStatusTypeSchema>

export const ResourceCountSchema = z.int().min(0)

export type ResourceCount = z.infer<typeof ResourceCountSchema>

export const EvaluationResultSchema = z
  .object({
    ComplianceStatus: z
      .intersection(
        PolicyComplianceStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              "Describes an Amazon Web Services account's compliance with the Firewall Manager policy.",
          }),
      )
      .exactOptional(),
    ViolatorCount: z
      .intersection(
        ResourceCountSchema,
        z
          .any()
          .meta({
            description:
              "The number of resources that are noncompliant with the specified policy. For WAF and Shield Advanced policies, a resource is considered noncompliant if it is not associated with the policy. For security group policies, a resource is considered noncompliant if it doesn't comply with the rules of the policy and remediation is disabled or not possible.",
          }),
      )
      .exactOptional(),
    EvaluationLimitExceeded: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that over 100 resources are noncompliant with the Firewall Manager policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes the compliance status for the account. An account is considered noncompliant if it includes resources that are not protected by the specified policy or that don't comply with the policy.",
  })

export type EvaluationResult = z.infer<typeof EvaluationResultSchema>

export const EvaluationResultsSchema = z.array(EvaluationResultSchema)

export type EvaluationResults = z.infer<typeof EvaluationResultsSchema>

export const PolicyComplianceStatusSchema = z
  .object({
    PolicyOwner: z
      .intersection(
        AWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account that created the Firewall Manager policy.',
          }),
      )
      .exactOptional(),
    PolicyId: z
      .intersection(
        PolicyIdSchema,
        z.any().meta({ description: 'The ID of the Firewall Manager policy.' }),
      )
      .exactOptional(),
    PolicyName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the Firewall Manager policy.' }),
      )
      .exactOptional(),
    MemberAccount: z
      .intersection(AWSAccountIdSchema, z.any().meta({ description: 'The member account ID.' }))
      .exactOptional(),
    EvaluationResults: z
      .intersection(
        EvaluationResultsSchema,
        z.any().meta({ description: 'An array of <code>EvaluationResult</code> objects.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp of the last update to the <code>EvaluationResult</code> objects.',
          }),
      )
      .exactOptional(),
    IssueInfoMap: z
      .intersection(
        IssueInfoMapSchema,
        z
          .any()
          .meta({
            description:
              'Details about problems with dependent services, such as WAF or Config, and the error message received that indicates the problem with the service.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether the account is compliant with the specified policy. An account is considered noncompliant if it includes resources that are not protected by the policy, for WAF and Shield Advanced policies, or that are noncompliant with the policy, for security group policies.',
  })

export type PolicyComplianceStatus = z.infer<typeof PolicyComplianceStatusSchema>

export const PolicyComplianceStatusListSchema = z.array(PolicyComplianceStatusSchema)

export type PolicyComplianceStatusList = z.infer<typeof PolicyComplianceStatusListSchema>

export const ListComplianceStatusResponseSchema = z.object({
  PolicyComplianceStatusList: z
    .intersection(
      PolicyComplianceStatusListSchema,
      z.any().meta({ description: 'An array of <code>PolicyComplianceStatus</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>PolicyComplianceStatus</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicyComplianceStatus</code> objects, submit another <code>ListComplianceStatus</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListComplianceStatusResponse = z.infer<typeof ListComplianceStatusResponseSchema>

export const ListComplianceStatusRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Firewall Manager policy that you want the details for.',
      }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicyComplianceStatus</code> objects. For the second and subsequent <code>ListComplianceStatus</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicyComplianceStatus</code> objects.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>PolicyComplianceStatus</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicyComplianceStatus</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicyComplianceStatus</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListComplianceStatusRequest = z.infer<typeof ListComplianceStatusRequestSchema>

export const DiscoveredResourceSchema = z
  .object({
    URI: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description: 'The universal resource identifier (URI) of the discovered resource.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID associated with the discovered resource.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the discovered resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the discovered resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A resource in the organization that's available to be associated with a Firewall Manager resource set.",
  })

export type DiscoveredResource = z.infer<typeof DiscoveredResourceSchema>

export const DiscoveredResourceListSchema = z.array(DiscoveredResourceSchema)

export type DiscoveredResourceList = z.infer<typeof DiscoveredResourceListSchema>

export const ListDiscoveredResourcesResponseSchema = z.object({
  Items: z
    .intersection(
      DiscoveredResourceListSchema,
      z.any().meta({ description: 'Details of the resources that were discovered.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListDiscoveredResourcesResponse = z.infer<typeof ListDiscoveredResourcesResponseSchema>

export const AWSAccountIdListSchema = z.array(AWSAccountIdSchema)

export type AWSAccountIdList = z.infer<typeof AWSAccountIdListSchema>

export const ListDiscoveredResourcesRequestSchema = z.object({
  MemberAccountIds: z.intersection(
    AWSAccountIdListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account IDs to discover resources in. Only one account is supported per request. The account must be a member of your organization.',
      }),
  ),
  ResourceType: z.intersection(
    ResourceTypeSchema,
    z.any().meta({ description: 'The type of resources to discover.' }),
  ),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListDiscoveredResourcesRequest = z.infer<typeof ListDiscoveredResourcesRequestSchema>

export const MemberAccountsSchema = z.array(AWSAccountIdSchema)

export type MemberAccounts = z.infer<typeof MemberAccountsSchema>

export const ListMemberAccountsResponseSchema = z.object({
  MemberAccounts: z
    .intersection(MemberAccountsSchema, z.any().meta({ description: 'An array of account IDs.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you have more member account IDs than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more IDs, submit another <code>ListMemberAccounts</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListMemberAccountsResponse = z.infer<typeof ListMemberAccountsResponseSchema>

export const ListMemberAccountsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more account IDs than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of IDs. For the second and subsequent <code>ListMemberAccountsRequest</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of member account IDs.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of member account IDs that you want Firewall Manager to return for this request. If you have more IDs than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of member account IDs.',
        }),
    )
    .exactOptional(),
})

export type ListMemberAccountsRequest = z.infer<typeof ListMemberAccountsRequestSchema>

export const PolicySummarySchema = z
  .object({
    PolicyArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the specified policy.' }),
      )
      .exactOptional(),
    PolicyId: z
      .intersection(
        PolicyIdSchema,
        z.any().meta({ description: 'The ID of the specified policy.' }),
      )
      .exactOptional(),
    PolicyName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the specified policy.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of resource protected by or in scope of the policy. This is in the format shown in the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services Resource Types Reference</a>. For WAF and Shield Advanced, examples include <code>AWS::ElasticLoadBalancingV2::LoadBalancer</code> and <code>AWS::CloudFront::Distribution</code>. For a security group common policy, valid values are <code>AWS::EC2::NetworkInterface</code> and <code>AWS::EC2::Instance</code>. For a security group content audit policy, valid values are <code>AWS::EC2::SecurityGroup</code>, <code>AWS::EC2::NetworkInterface</code>, and <code>AWS::EC2::Instance</code>. For a security group usage audit policy, the value is <code>AWS::EC2::SecurityGroup</code>. For an Network Firewall policy or DNS Firewall policy, the value is <code>AWS::EC2::VPC</code>.',
          }),
      )
      .exactOptional(),
    SecurityServiceType: z
      .intersection(
        SecurityServiceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The service that the policy is using to protect the resources. This specifies the type of policy that is created, either an WAF policy, a Shield Advanced policy, or a security group policy.',
          }),
      )
      .exactOptional(),
    RemediationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if the policy should be automatically applied to new resources.',
          }),
      )
      .exactOptional(),
    DeleteUnusedFMManagedResources: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether Firewall Manager should automatically remove protections from resources that leave the policy scope and clean up resources that Firewall Manager is managing for accounts when those accounts leave policy scope. For example, Firewall Manager will disassociate a Firewall Manager managed web ACL from a protected customer resource when the customer resource leaves policy scope. </p> <p>By default, Firewall Manager doesn't remove protections or delete Firewall Manager managed resources. </p> <p>This option is not available for Shield Advanced or WAF Classic policies.</p>",
          }),
      )
      .exactOptional(),
    PolicyStatus: z
      .intersection(
        CustomerPolicyStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the policy is in or out of an admin's policy or Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the policy.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the policy, but they can't edit or delete the policy. Existing policy protections stay in place. Any new resources that come into scope of the policy won't be protected.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the Firewall Manager policy. ' })

export type PolicySummary = z.infer<typeof PolicySummarySchema>

export const PolicySummaryListSchema = z.array(PolicySummarySchema)

export type PolicySummaryList = z.infer<typeof PolicySummaryListSchema>

export const ListPoliciesResponseSchema = z.object({
  PolicyList: z
    .intersection(
      PolicySummaryListSchema,
      z.any().meta({ description: 'An array of <code>PolicySummary</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>PolicySummary</code> objects than the number that you specified for <code>MaxResults</code> in the request, the response includes a <code>NextToken</code> value. To list more <code>PolicySummary</code> objects, submit another <code>ListPolicies</code> request, and specify the <code>NextToken</code> value from the response in the <code>NextToken</code> value in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListPoliciesResponse = z.infer<typeof ListPoliciesResponseSchema>

export const ListPoliciesRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> and you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, Firewall Manager returns a <code>NextToken</code> value in the response that allows you to list another group of <code>PolicySummary</code> objects. For the second and subsequent <code>ListPolicies</code> requests, specify the value of <code>NextToken</code> from the previous response to get information about another batch of <code>PolicySummary</code> objects.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>PolicySummary</code> objects that you want Firewall Manager to return for this request. If you have more <code>PolicySummary</code> objects than the number that you specify for <code>MaxResults</code>, the response includes a <code>NextToken</code> value that you can use to get another batch of <code>PolicySummary</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListPoliciesRequest = z.infer<typeof ListPoliciesRequestSchema>

export const ProtocolsListDataSummarySchema = z
  .object({
    ListArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the specified protocols list.' }),
      )
      .exactOptional(),
    ListId: z
      .intersection(
        ListIdSchema,
        z.any().meta({ description: 'The ID of the specified protocols list.' }),
      )
      .exactOptional(),
    ListName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the specified protocols list.' }),
      )
      .exactOptional(),
    ProtocolsList: z
      .intersection(
        ProtocolsListSchema,
        z
          .any()
          .meta({ description: 'An array of protocols in the Firewall Manager protocols list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the Firewall Manager protocols list.' })

export type ProtocolsListDataSummary = z.infer<typeof ProtocolsListDataSummarySchema>

export const ProtocolsListsDataSchema = z.array(ProtocolsListDataSummarySchema)

export type ProtocolsListsData = z.infer<typeof ProtocolsListsDataSchema>

export const ListProtocolsListsResponseSchema = z.object({
  ProtocolsLists: z
    .intersection(
      ProtocolsListsDataSchema,
      z.any().meta({ description: 'An array of <code>ProtocolsListDataSummary</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. You can use this token in subsequent requests to retrieve the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListProtocolsListsResponse = z.infer<typeof ListProtocolsListsResponseSchema>

export const ListProtocolsListsRequestSchema = z.object({
  DefaultLists: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>MaxResults</code> in your list request, and you have more objects than the maximum, Firewall Manager returns this token in the response. For all but the first request, you provide the token returned by the prior request in the request parameters, to retrieve the next batch of objects.',
        }),
    )
    .exactOptional(),
  MaxResults: z.intersection(
    PaginationMaxResultsSchema,
    z
      .any()
      .meta({
        description:
          "<p>The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.</p> <p>If you don't specify this, Firewall Manager returns all available objects.</p>",
      }),
  ),
})

export type ListProtocolsListsRequest = z.infer<typeof ListProtocolsListsRequestSchema>

export const ResourceSchema = z
  .object({
    URI: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: "The resource's universal resource indicator (URI)." }),
    ),
    AccountId: z
      .intersection(
        AWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID that the associated resource belongs to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details of a resource that is associated to an Firewall Manager resource set.',
  })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceListSchema = z.array(ResourceSchema)

export type ResourceList = z.infer<typeof ResourceListSchema>

export const ListResourceSetResourcesResponseSchema = z.object({
  Items: z.intersection(
    ResourceListSchema,
    z
      .any()
      .meta({
        description: "An array of the associated resources' uniform resource identifiers (URI).",
      }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListResourceSetResourcesResponse = z.infer<
  typeof ListResourceSetResourcesResponseSchema
>

export const ListResourceSetResourcesRequestSchema = z.object({
  Identifier: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the resource set, used in a request to refer to the resource set.',
      }),
  ),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListResourceSetResourcesRequest = z.infer<typeof ListResourceSetResourcesRequestSchema>

export const ResourceSetSummarySchema = z
  .object({
    Id: z
      .intersection(
        Base62IdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the resource set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              "The descriptive name of the resource set. You can't change the name of a resource set after you create it.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the resource set.' }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The last time that the resource set was changed.' }),
      )
      .exactOptional(),
    ResourceSetStatus: z
      .intersection(
        ResourceSetStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the resource set is in or out of an admin's Region scope.</p> <ul> <li> <p> <code>ACTIVE</code> - The administrator can manage and delete the resource set.</p> </li> <li> <p> <code>OUT_OF_ADMIN_SCOPE</code> - The administrator can view the resource set, but they can't edit or delete the resource set. Existing protections stay in place. Any new resource that come into scope of the resource set won't be protected.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summarizes the resource sets used in a policy.' })

export type ResourceSetSummary = z.infer<typeof ResourceSetSummarySchema>

export const ResourceSetSummaryListSchema = z.array(ResourceSetSummarySchema)

export type ResourceSetSummaryList = z.infer<typeof ResourceSetSummaryListSchema>

export const ListResourceSetsResponseSchema = z.object({
  ResourceSets: z
    .intersection(
      ResourceSetSummaryListSchema,
      z.any().meta({ description: 'An array of <code>ResourceSetSummary</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListResourceSetsResponse = z.infer<typeof ListResourceSetsResponseSchema>

export const ListResourceSetsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>MaxResults</code> setting, if the number of objects that are still available for retrieval exceeds the maximum you requested, Firewall Manager returns a <code>NextToken</code> value in the response. To retrieve the next batch of objects, use the token returned from the prior request in your next request.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PaginationMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you want Firewall Manager to return for this request. If more objects are available, in the response, Firewall Manager provides a <code>NextToken</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListResourceSetsRequest = z.infer<typeof ListResourceSetsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  TagList: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const FirewallPolicyIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type FirewallPolicyId = z.infer<typeof FirewallPolicyIdSchema>

export const FirewallPolicyNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(1024)

export type FirewallPolicyName = z.infer<typeof FirewallPolicyNameSchema>

export const ThirdPartyFirewallFirewallPolicySchema = z
  .object({
    FirewallPolicyId: z
      .intersection(
        FirewallPolicyIdSchema,
        z.any().meta({ description: 'The ID of the specified firewall policy.' }),
      )
      .exactOptional(),
    FirewallPolicyName: z
      .intersection(
        FirewallPolicyNameSchema,
        z.any().meta({ description: 'The name of the specified firewall policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Configures the third-party firewall's firewall policy." })

export type ThirdPartyFirewallFirewallPolicy = z.infer<
  typeof ThirdPartyFirewallFirewallPolicySchema
>

export const ThirdPartyFirewallFirewallPoliciesSchema = z.array(
  ThirdPartyFirewallFirewallPolicySchema,
)

export type ThirdPartyFirewallFirewallPolicies = z.infer<
  typeof ThirdPartyFirewallFirewallPoliciesSchema
>

export const ListThirdPartyFirewallFirewallPoliciesResponseSchema = z.object({
  ThirdPartyFirewallFirewallPolicies: z
    .intersection(
      ThirdPartyFirewallFirewallPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>ThirdPartyFirewallFirewallPolicies</code> element for each third-party firewall policies that the specified third-party firewall vendor is associated with. Each <code>ThirdPartyFirewallFirewallPolicies</code> element contains the firewall policy name and ID.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The value that you will use for <code>NextToken</code> in the next <code>ListThirdPartyFirewallFirewallPolicies</code> request.',
        }),
    )
    .exactOptional(),
})

export type ListThirdPartyFirewallFirewallPoliciesResponse = z.infer<
  typeof ListThirdPartyFirewallFirewallPoliciesResponseSchema
>

export const ListThirdPartyFirewallFirewallPoliciesRequestSchema = z.object({
  ThirdPartyFirewall: z.intersection(
    ThirdPartyFirewallSchema,
    z.any().meta({ description: 'The name of the third-party firewall vendor.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            "<p>If the previous response included a <code>NextToken</code> element, the specified third-party firewall vendor is associated with more third-party firewall policies. To get more third-party firewall policies, submit another <code>ListThirdPartyFirewallFirewallPoliciesRequest</code> request.</p> <p> For the value of <code>NextToken</code>, specify the value of <code>NextToken</code> from the previous response. If the previous response didn't include a <code>NextToken</code> element, there are no more third-party firewall policies to get. </p>",
        }),
    )
    .exactOptional(),
  MaxResults: z.intersection(
    PaginationMaxResultsSchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of third-party firewall policies that you want Firewall Manager to return. If the specified third-party firewall vendor is associated with more than <code>MaxResults</code> firewall policies, the response includes a <code>NextToken</code> element. <code>NextToken</code> contains an encrypted token that identifies the first third-party firewall policies that Firewall Manager will return if you submit another request.',
      }),
  ),
})

export type ListThirdPartyFirewallFirewallPoliciesRequest = z.infer<
  typeof ListThirdPartyFirewallFirewallPoliciesRequestSchema
>

export const PutAdminAccountRequestSchema = z.object({
  AdminAccount: z.intersection(
    AWSAccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account ID to add as an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by <a>AssociateAdminAccount</a>. For more information about Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>.',
      }),
  ),
  AdminScope: z
    .intersection(
      AdminScopeSchema,
      z
        .any()
        .meta({
          description:
            'Configures the resources that the specified Firewall Manager administrator can manage. As a best practice, set the administrative scope according to the principles of least privilege. Only grant the administrator the specific resources or permissions that they need to perform the duties of their role.',
        }),
    )
    .exactOptional(),
})

export type PutAdminAccountRequest = z.infer<typeof PutAdminAccountRequestSchema>

export const PutAppsListResponseSchema = z.object({
  AppsList: z
    .intersection(
      AppsListDataSchema,
      z.any().meta({ description: 'The details of the Firewall Manager applications list.' }),
    )
    .exactOptional(),
  AppsListArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the applications list.' }),
    )
    .exactOptional(),
})

export type PutAppsListResponse = z.infer<typeof PutAppsListResponseSchema>

export const PutAppsListRequestSchema = z.object({
  AppsList: z.intersection(
    AppsListDataSchema,
    z
      .any()
      .meta({
        description: 'The details of the Firewall Manager applications list to be created.',
      }),
  ),
  TagList: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the resource.' }),
    )
    .exactOptional(),
})

export type PutAppsListRequest = z.infer<typeof PutAppsListRequestSchema>

export const PutNotificationChannelRequestSchema = z.object({
  SnsTopicArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the SNS topic that collects notifications from Firewall Manager.',
      }),
  ),
  SnsRoleName: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that allows Amazon SNS to record Firewall Manager activity. ',
      }),
  ),
})

export type PutNotificationChannelRequest = z.infer<typeof PutNotificationChannelRequestSchema>

export const PutPolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      PolicySchema,
      z.any().meta({ description: 'The details of the Firewall Manager policy.' }),
    )
    .exactOptional(),
  PolicyArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
    )
    .exactOptional(),
})

export type PutPolicyResponse = z.infer<typeof PutPolicyResponseSchema>

export const PutPolicyRequestSchema = z.object({
  Policy: z.intersection(
    PolicySchema,
    z.any().meta({ description: 'The details of the Firewall Manager policy to be created.' }),
  ),
  TagList: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to add to the Amazon Web Services resource.' }),
    )
    .exactOptional(),
})

export type PutPolicyRequest = z.infer<typeof PutPolicyRequestSchema>

export const PutProtocolsListResponseSchema = z.object({
  ProtocolsList: z
    .intersection(
      ProtocolsListDataSchema,
      z.any().meta({ description: 'The details of the Firewall Manager protocols list.' }),
    )
    .exactOptional(),
  ProtocolsListArn: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the protocols list.' }),
    )
    .exactOptional(),
})

export type PutProtocolsListResponse = z.infer<typeof PutProtocolsListResponseSchema>

export const PutProtocolsListRequestSchema = z.object({
  ProtocolsList: z.intersection(
    ProtocolsListDataSchema,
    z
      .any()
      .meta({ description: 'The details of the Firewall Manager protocols list to be created.' }),
  ),
  TagList: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the resource.' }),
    )
    .exactOptional(),
})

export type PutProtocolsListRequest = z.infer<typeof PutProtocolsListRequestSchema>

export const PutResourceSetResponseSchema = z.object({
  ResourceSet: z.intersection(
    ResourceSetSchema,
    z.any().meta({ description: 'Details about the resource set.' }),
  ),
  ResourceSetArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource set.' }),
  ),
})

export type PutResourceSetResponse = z.infer<typeof PutResourceSetResponseSchema>

export const PutResourceSetRequestSchema = z.object({
  ResourceSet: z.intersection(
    ResourceSetSchema,
    z.any().meta({ description: 'Details about the resource set to be created or updated.&gt;' }),
  ),
  TagList: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Retrieves the tags associated with the specified resource set. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
        }),
    )
    .exactOptional(),
})

export type PutResourceSetRequest = z.infer<typeof PutResourceSetRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      }),
  ),
  TagList: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags to add to the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource to return tags for. The Firewall Manager resources that support tagging are policies, applications lists, and protocols lists. ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of the tags to remove from the resource. ' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const CustomerPolicyScopeIdTypeSchema = z.enum(['ACCOUNT', 'ORG_UNIT'])

export type CustomerPolicyScopeIdType = z.infer<typeof CustomerPolicyScopeIdTypeSchema>

export const DependentServiceNameSchema = z.enum([
  'AWSCONFIG',
  'AWSWAF',
  'AWSSHIELD_ADVANCED',
  'AWSVPC',
])

export type DependentServiceName = z.infer<typeof DependentServiceNameSchema>

export const PreviousListVersionSchema = z
  .string()
  .regex(/^\d{1,2}$/)
  .min(1)
  .max(2)

export type PreviousListVersion = z.infer<typeof PreviousListVersionSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSFMS20180101AssociateAdminAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.AssociateAdminAccount'),
  }),
  json: AssociateAdminAccountRequestSchema,
})

export const postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.AssociateThirdPartyFirewall'),
  }),
  json: AssociateThirdPartyFirewallRequestSchema,
  response: AssociateThirdPartyFirewallResponseSchema,
})

export const postXAmzTargetAWSFMS20180101BatchAssociateResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.BatchAssociateResource'),
  }),
  json: BatchAssociateResourceRequestSchema,
  response: BatchAssociateResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101BatchDisassociateResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.BatchDisassociateResource'),
  }),
  json: BatchDisassociateResourceRequestSchema,
  response: BatchDisassociateResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteAppsListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.DeleteAppsList'),
  }),
  json: DeleteAppsListRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteNotificationChannelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.DeleteNotificationChannel'),
  }),
  json: DeleteNotificationChannelRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeletePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.DeletePolicy'),
  }),
  json: DeletePolicyRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteProtocolsListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.DeleteProtocolsList'),
  }),
  json: DeleteProtocolsListRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DeleteResourceSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.DeleteResourceSet'),
  }),
  json: DeleteResourceSetRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DisassociateAdminAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.DisassociateAdminAccount'),
  }),
  json: DisassociateAdminAccountRequestSchema,
})

export const postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.DisassociateThirdPartyFirewall'),
  }),
  json: DisassociateThirdPartyFirewallRequestSchema,
  response: DisassociateThirdPartyFirewallResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetAdminAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetAdminAccount'),
  }),
  json: GetAdminAccountRequestSchema,
  response: GetAdminAccountResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetAdminScopeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetAdminScope'),
  }),
  json: GetAdminScopeRequestSchema,
  response: GetAdminScopeResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetAppsListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetAppsList'),
  }),
  json: GetAppsListRequestSchema,
  response: GetAppsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetComplianceDetailHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetComplianceDetail'),
  }),
  json: GetComplianceDetailRequestSchema,
  response: GetComplianceDetailResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetNotificationChannelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetNotificationChannel'),
  }),
  json: GetNotificationChannelRequestSchema,
  response: GetNotificationChannelResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetPolicy'),
  }),
  json: GetPolicyRequestSchema,
  response: GetPolicyResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetProtectionStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetProtectionStatus'),
  }),
  json: GetProtectionStatusRequestSchema,
  response: GetProtectionStatusResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetProtocolsListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetProtocolsList'),
  }),
  json: GetProtocolsListRequestSchema,
  response: GetProtocolsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetResourceSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetResourceSet'),
  }),
  json: GetResourceSetRequestSchema,
  response: GetResourceSetResponseSchema,
})

export const postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'),
    }),
    json: GetThirdPartyFirewallAssociationStatusRequestSchema,
    response: GetThirdPartyFirewallAssociationStatusResponseSchema,
  })

export const postXAmzTargetAWSFMS20180101GetViolationDetailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.GetViolationDetails'),
  }),
  json: GetViolationDetailsRequestSchema,
  response: GetViolationDetailsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListAdminAccountsForOrganization'),
  }),
  json: ListAdminAccountsForOrganizationRequestSchema,
  response: ListAdminAccountsForOrganizationResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListAdminsManagingAccountHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListAdminsManagingAccount'),
  }),
  json: ListAdminsManagingAccountRequestSchema,
  response: ListAdminsManagingAccountResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListAppsListsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListAppsLists'),
  }),
  json: ListAppsListsRequestSchema,
  response: ListAppsListsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListComplianceStatusHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListComplianceStatus'),
  }),
  json: ListComplianceStatusRequestSchema,
  response: ListComplianceStatusResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListDiscoveredResourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListDiscoveredResources'),
  }),
  json: ListDiscoveredResourcesRequestSchema,
  response: ListDiscoveredResourcesResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListMemberAccountsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListMemberAccounts'),
  }),
  json: ListMemberAccountsRequestSchema,
  response: ListMemberAccountsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListPoliciesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListPolicies'),
  }),
  json: ListPoliciesRequestSchema,
  response: ListPoliciesResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListProtocolsListsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListProtocolsLists'),
  }),
  json: ListProtocolsListsRequestSchema,
  response: ListProtocolsListsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListResourceSetResourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListResourceSetResources'),
  }),
  json: ListResourceSetResourcesRequestSchema,
  response: ListResourceSetResourcesResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListResourceSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListResourceSets'),
  }),
  json: ListResourceSetsRequestSchema,
  response: ListResourceSetsResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies'),
    }),
    json: ListThirdPartyFirewallFirewallPoliciesRequestSchema,
    response: ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  })

export const postXAmzTargetAWSFMS20180101PutAdminAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.PutAdminAccount'),
  }),
  json: PutAdminAccountRequestSchema,
})

export const postXAmzTargetAWSFMS20180101PutAppsListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.PutAppsList'),
  }),
  json: PutAppsListRequestSchema,
  response: PutAppsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101PutNotificationChannelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.PutNotificationChannel'),
  }),
  json: PutNotificationChannelRequestSchema,
})

export const postXAmzTargetAWSFMS20180101PutPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.PutPolicy'),
  }),
  json: PutPolicyRequestSchema,
  response: PutPolicyResponseSchema,
})

export const postXAmzTargetAWSFMS20180101PutProtocolsListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.PutProtocolsList'),
  }),
  json: PutProtocolsListRequestSchema,
  response: PutProtocolsListResponseSchema,
})

export const postXAmzTargetAWSFMS20180101PutResourceSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.PutResourceSet'),
  }),
  json: PutResourceSetRequestSchema,
  response: PutResourceSetResponseSchema,
})

export const postXAmzTargetAWSFMS20180101TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSFMS20180101UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSFMS_20180101.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})
