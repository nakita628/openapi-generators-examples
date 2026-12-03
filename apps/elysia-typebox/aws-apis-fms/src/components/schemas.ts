import { t } from 'elysia'

export const AWSAccountIdSchema = t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 1024 })

export const AssociateAdminAccountRequestSchema = t.Object(
  { AdminAccount: t.Intersect([AWSAccountIdSchema, t.Unknown()]) },
  { title: 'AssociateAdminAccountRequest' },
)

export const InvalidOperationExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalErrorExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ThirdPartyFirewallAssociationStatusSchema = t.UnionEnum(
  ['ONBOARDING', 'ONBOARD_COMPLETE', 'OFFBOARDING', 'OFFBOARD_COMPLETE', 'NOT_EXIST'],
  { default: undefined },
)

export const AssociateThirdPartyFirewallResponseSchema = t.Object({
  ThirdPartyFirewallStatus: t.Optional(
    t.Intersect([ThirdPartyFirewallAssociationStatusSchema, t.Unknown()]),
  ),
})

export const ThirdPartyFirewallSchema = t.UnionEnum(
  ['PALO_ALTO_NETWORKS_CLOUD_NGFW', 'FORTIGATE_CLOUD_NATIVE_FIREWALL'],
  { default: undefined },
)

export const AssociateThirdPartyFirewallRequestSchema = t.Object(
  { ThirdPartyFirewall: t.Intersect([ThirdPartyFirewallSchema, t.Unknown()]) },
  { title: 'AssociateThirdPartyFirewallRequest' },
)

export const IdentifierSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 2048,
})

export const FailedItemReasonSchema = t.UnionEnum(
  [
    'NOT_VALID_ARN',
    'NOT_VALID_PARTITION',
    'NOT_VALID_REGION',
    'NOT_VALID_SERVICE',
    'NOT_VALID_RESOURCE_TYPE',
    'NOT_VALID_ACCOUNT_ID',
  ],
  { default: undefined },
)

export const FailedItemSchema = t.Object(
  {
    URI: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([FailedItemReasonSchema, t.Unknown()])),
  },
  {
    description:
      "Details of a resource that failed when trying to update it's association to a resource set.",
  },
)

export const FailedItemListSchema = t.Array(FailedItemSchema)

export const BatchAssociateResourceResponseSchema = t.Object({
  ResourceSetIdentifier: t.Intersect([IdentifierSchema, t.Unknown()]),
  FailedItems: t.Intersect([FailedItemListSchema, t.Unknown()]),
})

export const IdentifierListSchema = t.Array(IdentifierSchema)

export const BatchAssociateResourceRequestSchema = t.Object(
  {
    ResourceSetIdentifier: t.Intersect([IdentifierSchema, t.Unknown()]),
    Items: t.Intersect([IdentifierListSchema, t.Unknown()]),
  },
  { title: 'BatchAssociateResourceRequest' },
)

export const BatchDisassociateResourceResponseSchema = t.Object({
  ResourceSetIdentifier: t.Intersect([IdentifierSchema, t.Unknown()]),
  FailedItems: t.Intersect([FailedItemListSchema, t.Unknown()]),
})

export const BatchDisassociateResourceRequestSchema = t.Object(
  {
    ResourceSetIdentifier: t.Intersect([IdentifierSchema, t.Unknown()]),
    Items: t.Intersect([IdentifierListSchema, t.Unknown()]),
  },
  { title: 'BatchDisassociateResourceRequest' },
)

export const ListIdSchema = t.String({
  pattern: '^[a-z0-9A-Z-]{36}$',
  minLength: 36,
  maxLength: 36,
})

export const DeleteAppsListRequestSchema = t.Object(
  { ListId: t.Intersect([ListIdSchema, t.Unknown()]) },
  { title: 'DeleteAppsListRequest' },
)

export const DeleteNotificationChannelRequestSchema = t.Object(
  {},
  { title: 'DeleteNotificationChannelRequest' },
)

export const PolicyIdSchema = t.String({
  pattern: '^[a-z0-9A-Z-]{36}$',
  minLength: 36,
  maxLength: 36,
})

export const BooleanSchema = t.Boolean()

export const DeletePolicyRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    DeleteAllPolicyResources: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeletePolicyRequest' },
)

export const DeleteProtocolsListRequestSchema = t.Object(
  { ListId: t.Intersect([ListIdSchema, t.Unknown()]) },
  { title: 'DeleteProtocolsListRequest' },
)

export const Base62IdSchema = t.String({
  pattern: '^[a-z0-9A-Z]{22}$',
  minLength: 22,
  maxLength: 22,
})

export const DeleteResourceSetRequestSchema = t.Object(
  { Identifier: t.Intersect([Base62IdSchema, t.Unknown()]) },
  { title: 'DeleteResourceSetRequest' },
)

export const DisassociateAdminAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateAdminAccountRequest' },
)

export const DisassociateThirdPartyFirewallResponseSchema = t.Object({
  ThirdPartyFirewallStatus: t.Optional(
    t.Intersect([ThirdPartyFirewallAssociationStatusSchema, t.Unknown()]),
  ),
})

export const DisassociateThirdPartyFirewallRequestSchema = t.Object(
  { ThirdPartyFirewall: t.Intersect([ThirdPartyFirewallSchema, t.Unknown()]) },
  { title: 'DisassociateThirdPartyFirewallRequest' },
)

export const AccountRoleStatusSchema = t.UnionEnum(
  ['READY', 'CREATING', 'PENDING_DELETION', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const GetAdminAccountResponseSchema = t.Object({
  AdminAccount: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
  RoleStatus: t.Optional(t.Intersect([AccountRoleStatusSchema, t.Unknown()])),
})

export const GetAdminAccountRequestSchema = t.Object({}, { title: 'GetAdminAccountRequest' })

export const AccountIdListSchema = t.Array(AWSAccountIdSchema)

export const AccountScopeSchema = t.Object(
  {
    Accounts: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
    AllAccountsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExcludeSpecifiedAccounts: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      "Configures the accounts within the administrator's Organizations organization that the specified Firewall Manager administrator can apply policies to.",
  },
)

export const OrganizationalUnitIdSchema = t.String({
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  minLength: 16,
  maxLength: 68,
})

export const OrganizationalUnitIdListSchema = t.Array(OrganizationalUnitIdSchema)

export const OrganizationalUnitScopeSchema = t.Object(
  {
    OrganizationalUnits: t.Optional(t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()])),
    AllOrganizationalUnitsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExcludeSpecifiedOrganizationalUnits: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Defines the Organizations organizational units (OUs) that the specified Firewall Manager administrator can apply policies to. For more information about OUs in Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_ous.html">Managing organizational units (OUs) </a> in the <i>Organizations User Guide</i>.',
  },
)

export const AWSRegionSchema = t.String({
  pattern: '^(af|ap|ca|eu|il|me|mx|sa|us|cn|us-gov)-\\w+-\\d+$',
  minLength: 6,
  maxLength: 32,
})

export const AWSRegionListSchema = t.Array(AWSRegionSchema, { minItems: 0, maxItems: 64 })

export const RegionScopeSchema = t.Object(
  {
    Regions: t.Optional(t.Intersect([AWSRegionListSchema, t.Unknown()])),
    AllRegionsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Defines the Amazon Web Services Regions that the specified Firewall Manager administrator can manage.',
  },
)

export const SecurityServiceTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const SecurityServiceTypeListSchema = t.Array(SecurityServiceTypeSchema, {
  minItems: 0,
  maxItems: 32,
})

export const PolicyTypeScopeSchema = t.Object(
  {
    PolicyTypes: t.Optional(t.Intersect([SecurityServiceTypeListSchema, t.Unknown()])),
    AllPolicyTypesEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Defines the policy types that the specified Firewall Manager administrator can manage.',
  },
)

export const AdminScopeSchema = t.Object(
  {
    AccountScope: t.Optional(t.Intersect([AccountScopeSchema, t.Unknown()])),
    OrganizationalUnitScope: t.Optional(t.Intersect([OrganizationalUnitScopeSchema, t.Unknown()])),
    RegionScope: t.Optional(t.Intersect([RegionScopeSchema, t.Unknown()])),
    PolicyTypeScope: t.Optional(t.Intersect([PolicyTypeScopeSchema, t.Unknown()])),
  },
  {
    description:
      'Defines the resources that the Firewall Manager administrator can manage. For more information about administrative scope, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.',
  },
)

export const OrganizationStatusSchema = t.UnionEnum(
  ['ONBOARDING', 'ONBOARDING_COMPLETE', 'OFFBOARDING', 'OFFBOARDING_COMPLETE'],
  { default: undefined },
)

export const GetAdminScopeResponseSchema = t.Object({
  AdminScope: t.Optional(t.Intersect([AdminScopeSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([OrganizationStatusSchema, t.Unknown()])),
})

export const GetAdminScopeRequestSchema = t.Object(
  { AdminAccount: t.Intersect([AWSAccountIdSchema, t.Unknown()]) },
  { title: 'GetAdminScopeRequest' },
)

export const ResourceNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateTokenSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const TimeStampSchema = t.Date()

export const ProtocolSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 20,
})

export const IPPortNumberSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const AppSchema = t.Object(
  {
    AppName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    Port: t.Intersect([IPPortNumberSchema, t.Unknown()]),
  },
  { description: 'An individual Firewall Manager application.' },
)

export const AppsListSchema = t.Array(AppSchema)

export const PreviousAppsListSchema = t.Record(t.String(), AppsListSchema)

export const AppsListDataSchema = t.Object(
  {
    ListId: t.Optional(t.Intersect([ListIdSchema, t.Unknown()])),
    ListName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ListUpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    AppsList: t.Intersect([AppsListSchema, t.Unknown()]),
    PreviousAppsList: t.Optional(t.Intersect([PreviousAppsListSchema, t.Unknown()])),
  },
  { description: 'An Firewall Manager applications list.' },
)

export const ResourceArnSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const GetAppsListResponseSchema = t.Object({
  AppsList: t.Optional(t.Intersect([AppsListDataSchema, t.Unknown()])),
  AppsListArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
})

export const GetAppsListRequestSchema = t.Object(
  {
    ListId: t.Intersect([ListIdSchema, t.Unknown()]),
    DefaultList: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetAppsListRequest' },
)

export const ResourceIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const ViolationReasonSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ResourceTypeSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const LengthBoundedStringSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ComplianceViolatorMetadataSchema = t.Record(t.String(), LengthBoundedStringSchema)

export const ComplianceViolatorSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ViolationReason: t.Optional(t.Intersect([ViolationReasonSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([ComplianceViolatorMetadataSchema, t.Unknown()])),
  },
  { description: 'Details of the resource that is not protected by the policy.' },
)

export const ComplianceViolatorsSchema = t.Array(ComplianceViolatorSchema)

export const DetailedInfoSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=,+\\-@]*)$',
  minLength: 1,
  maxLength: 4096,
})

export const IssueInfoMapSchema = t.Record(t.String(), DetailedInfoSchema)

export const PolicyComplianceDetailSchema = t.Object(
  {
    PolicyOwner: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    MemberAccount: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    Violators: t.Optional(t.Intersect([ComplianceViolatorsSchema, t.Unknown()])),
    EvaluationLimitExceeded: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExpiredAt: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    IssueInfoMap: t.Optional(t.Intersect([IssueInfoMapSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the noncompliant resources in a member account for a specific Firewall Manager policy. A maximum of 100 entries are displayed. If more than 100 resources are noncompliant, <code>EvaluationLimitExceeded</code> is set to <code>True</code>.',
  },
)

export const GetComplianceDetailResponseSchema = t.Object({
  PolicyComplianceDetail: t.Optional(t.Intersect([PolicyComplianceDetailSchema, t.Unknown()])),
})

export const GetComplianceDetailRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    MemberAccount: t.Intersect([AWSAccountIdSchema, t.Unknown()]),
  },
  { title: 'GetComplianceDetailRequest' },
)

export const GetNotificationChannelResponseSchema = t.Object({
  SnsTopicArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  SnsRoleName: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
})

export const GetNotificationChannelRequestSchema = t.Object(
  {},
  { title: 'GetNotificationChannelRequest' },
)

export const PolicyUpdateTokenSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const ManagedServiceDataSchema = t.String({
  pattern: '^((?!\\\\[nr]).)+',
  minLength: 1,
  maxLength: 10000,
})

export const FirewallDeploymentModelSchema = t.UnionEnum(['CENTRALIZED', 'DISTRIBUTED'], {
  default: undefined,
})

export const NetworkFirewallPolicySchema = t.Object(
  {
    FirewallDeploymentModel: t.Optional(t.Intersect([FirewallDeploymentModelSchema, t.Unknown()])),
  },
  {
    description:
      'Configures the firewall policy deployment model of Network Firewall. For information about Network Firewall deployment models, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/architectures.html">Network Firewall example architectures with routing</a> in the <i>Network Firewall Developer Guide</i>.',
  },
)

export const ThirdPartyFirewallPolicySchema = t.Object(
  {
    FirewallDeploymentModel: t.Optional(t.Intersect([FirewallDeploymentModelSchema, t.Unknown()])),
  },
  { description: 'Configures the deployment model for the third-party firewall.' },
)

export const PolicyOptionSchema = t.Object(
  {
    NetworkFirewallPolicy: t.Optional(t.Intersect([NetworkFirewallPolicySchema, t.Unknown()])),
    ThirdPartyFirewallPolicy: t.Optional(
      t.Intersect([ThirdPartyFirewallPolicySchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Contains the Network Firewall firewall policy options to configure the policy's deployment model and third-party firewall policy settings.",
  },
)

export const SecurityServicePolicyDataSchema = t.Object(
  {
    Type: t.Intersect([SecurityServiceTypeSchema, t.Unknown()]),
    ManagedServiceData: t.Optional(t.Intersect([ManagedServiceDataSchema, t.Unknown()])),
    PolicyOption: t.Optional(t.Intersect([PolicyOptionSchema, t.Unknown()])),
  },
  {
    description: 'Details about the security service that is being used to protect the resources.',
  },
)

export const ResourceTypeListSchema = t.Array(ResourceTypeSchema)

export const ResourceTagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const ResourceTagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const ResourceTagSchema = t.Object(
  {
    Key: t.Intersect([ResourceTagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([ResourceTagValueSchema, t.Unknown()])),
  },
  {
    description:
      'The resource tags that Firewall Manager uses to determine if a particular resource should be included or excluded from the Firewall Manager policy. Tags enable you to categorize your Amazon Web Services resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value. Firewall Manager combines the tags with "AND" so that, if you add more than one tag to a policy scope, a resource must have all the specified tags to be included or excluded. For more information, see <a href="https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/tag-editor.html">Working with Tag Editor</a>.',
  },
)

export const ResourceTagsSchema = t.Array(ResourceTagSchema, { minItems: 0, maxItems: 8 })

export const CustomerPolicyScopeIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const CustomerPolicyScopeIdListSchema = t.Array(CustomerPolicyScopeIdSchema)

export const CustomerPolicyScopeMapSchema = t.Record(t.String(), CustomerPolicyScopeIdListSchema)

export const ResourceSetIdsSchema = t.Array(Base62IdSchema)

export const ResourceDescriptionSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const CustomerPolicyStatusSchema = t.UnionEnum(['ACTIVE', 'OUT_OF_ADMIN_SCOPE'], {
  default: undefined,
})

export const PolicySchema = t.Object(
  {
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    PolicyName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    PolicyUpdateToken: t.Optional(t.Intersect([PolicyUpdateTokenSchema, t.Unknown()])),
    SecurityServicePolicyData: t.Intersect([SecurityServicePolicyDataSchema, t.Unknown()]),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    ResourceTypeList: t.Optional(t.Intersect([ResourceTypeListSchema, t.Unknown()])),
    ResourceTags: t.Optional(t.Intersect([ResourceTagsSchema, t.Unknown()])),
    ExcludeResourceTags: t.Intersect([BooleanSchema, t.Unknown()]),
    RemediationEnabled: t.Intersect([BooleanSchema, t.Unknown()]),
    DeleteUnusedFMManagedResources: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeMap: t.Optional(t.Intersect([CustomerPolicyScopeMapSchema, t.Unknown()])),
    ExcludeMap: t.Optional(t.Intersect([CustomerPolicyScopeMapSchema, t.Unknown()])),
    ResourceSetIds: t.Optional(t.Intersect([ResourceSetIdsSchema, t.Unknown()])),
    PolicyDescription: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PolicyStatus: t.Optional(t.Intersect([CustomerPolicyStatusSchema, t.Unknown()])),
  },
  { description: 'An Firewall Manager policy.' },
)

export const GetPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
  PolicyArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
})

export const GetPolicyRequestSchema = t.Object(
  { PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]) },
  { title: 'GetPolicyRequest' },
)

export const InvalidTypeExceptionSchema = t.Unknown()

export const ProtectionDataSchema = t.String()

export const PaginationTokenSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 4096,
})

export const GetProtectionStatusResponseSchema = t.Object({
  AdminAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
  ServiceType: t.Optional(t.Intersect([SecurityServiceTypeSchema, t.Unknown()])),
  Data: t.Optional(t.Intersect([ProtectionDataSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const PaginationMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const GetProtectionStatusRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    MemberAccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetProtectionStatusRequest' },
)

export const ProtocolsListSchema = t.Array(ProtocolSchema)

export const PreviousProtocolsListSchema = t.Record(t.String(), ProtocolsListSchema)

export const ProtocolsListDataSchema = t.Object(
  {
    ListId: t.Optional(t.Intersect([ListIdSchema, t.Unknown()])),
    ListName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ListUpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    ProtocolsList: t.Intersect([ProtocolsListSchema, t.Unknown()]),
    PreviousProtocolsList: t.Optional(t.Intersect([PreviousProtocolsListSchema, t.Unknown()])),
  },
  { description: 'An Firewall Manager protocols list.' },
)

export const GetProtocolsListResponseSchema = t.Object({
  ProtocolsList: t.Optional(t.Intersect([ProtocolsListDataSchema, t.Unknown()])),
  ProtocolsListArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
})

export const GetProtocolsListRequestSchema = t.Object(
  {
    ListId: t.Intersect([ListIdSchema, t.Unknown()]),
    DefaultList: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetProtocolsListRequest' },
)

export const NameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const DescriptionSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const ResourceSetStatusSchema = t.UnionEnum(['ACTIVE', 'OUT_OF_ADMIN_SCOPE'], {
  default: undefined,
})

export const ResourceSetSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([Base62IdSchema, t.Unknown()])),
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    UpdateToken: t.Optional(t.Intersect([UpdateTokenSchema, t.Unknown()])),
    ResourceTypeList: t.Intersect([ResourceTypeListSchema, t.Unknown()]),
    LastUpdateTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    ResourceSetStatus: t.Optional(t.Intersect([ResourceSetStatusSchema, t.Unknown()])),
  },
  { description: 'A set of resources to include in a policy.' },
)

export const GetResourceSetResponseSchema = t.Object({
  ResourceSet: t.Intersect([ResourceSetSchema, t.Unknown()]),
  ResourceSetArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
})

export const GetResourceSetRequestSchema = t.Object(
  { Identifier: t.Intersect([Base62IdSchema, t.Unknown()]) },
  { title: 'GetResourceSetRequest' },
)

export const MarketplaceSubscriptionOnboardingStatusSchema = t.UnionEnum(
  ['NO_SUBSCRIPTION', 'NOT_COMPLETE', 'COMPLETE'],
  { default: undefined },
)

export const GetThirdPartyFirewallAssociationStatusResponseSchema = t.Object({
  ThirdPartyFirewallStatus: t.Optional(
    t.Intersect([ThirdPartyFirewallAssociationStatusSchema, t.Unknown()]),
  ),
  MarketplaceOnboardingStatus: t.Optional(
    t.Intersect([MarketplaceSubscriptionOnboardingStatusSchema, t.Unknown()]),
  ),
})

export const GetThirdPartyFirewallAssociationStatusRequestSchema = t.Object(
  { ThirdPartyFirewall: t.Intersect([ThirdPartyFirewallSchema, t.Unknown()]) },
  { title: 'GetThirdPartyFirewallAssociationStatusRequest' },
)

export const ViolationTargetSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 1024 })

export const ReferenceRuleSchema = t.String()

export const TargetViolationReasonSchema = t.String({
  pattern: '\\w+',
  minLength: 0,
  maxLength: 256,
})

export const TargetViolationReasonsSchema = t.Array(TargetViolationReasonSchema)

export const PartialMatchSchema = t.Object(
  {
    Reference: t.Optional(t.Intersect([ReferenceRuleSchema, t.Unknown()])),
    TargetViolationReasons: t.Optional(t.Intersect([TargetViolationReasonsSchema, t.Unknown()])),
  },
  {
    description:
      'The reference rule that partially matches the <code>ViolationTarget</code> rule and violation reason.',
  },
)

export const PartialMatchesSchema = t.Array(PartialMatchSchema)

export const RemediationActionTypeSchema = t.UnionEnum(['REMOVE', 'MODIFY'], { default: undefined })

export const RemediationActionDescriptionSchema = t.String({
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export const CIDRSchema = t.String({ pattern: '[a-f0-9:./]+', minLength: 0, maxLength: 256 })

export const SecurityGroupRuleDescriptionSchema = t.Object(
  {
    IPV4Range: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    IPV6Range: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    FromPort: t.Optional(t.Intersect([IPPortNumberSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([IPPortNumberSchema, t.Unknown()])),
  },
  { description: 'Describes a set of permissions for a security group rule.' },
)

export const SecurityGroupRemediationActionSchema = t.Object(
  {
    RemediationActionType: t.Optional(t.Intersect([RemediationActionTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RemediationActionDescriptionSchema, t.Unknown()])),
    RemediationResult: t.Optional(t.Intersect([SecurityGroupRuleDescriptionSchema, t.Unknown()])),
    IsDefaultAction: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Remediation option for the rule specified in the <code>ViolationTarget</code>.' },
)

export const SecurityGroupRemediationActionsSchema = t.Array(SecurityGroupRemediationActionSchema)

export const AwsVPCSecurityGroupViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    ViolationTargetDescription: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    PartialMatches: t.Optional(t.Intersect([PartialMatchesSchema, t.Unknown()])),
    PossibleSecurityGroupRemediationActions: t.Optional(
      t.Intersect([SecurityGroupRemediationActionsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Violation detail for the rule violation in a security group when compared to the primary security group of the Firewall Manager policy.',
  },
)

export const ResourceIdListSchema = t.Array(ResourceIdSchema)

export const AwsEc2NetworkInterfaceViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    ViolatingSecurityGroups: t.Optional(t.Intersect([ResourceIdListSchema, t.Unknown()])),
  },
  { description: 'Violation detail for network interfaces associated with an EC2 instance.' },
)

export const AwsEc2NetworkInterfaceViolationsSchema = t.Array(AwsEc2NetworkInterfaceViolationSchema)

export const AwsEc2InstanceViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    AwsEc2NetworkInterfaceViolations: t.Optional(
      t.Intersect([AwsEc2NetworkInterfaceViolationsSchema, t.Unknown()]),
    ),
  },
  { description: 'Violation detail for an EC2 instance resource.' },
)

export const NetworkFirewallMissingFirewallViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    VPC: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    TargetViolationReason: t.Optional(t.Intersect([TargetViolationReasonSchema, t.Unknown()])),
  },
  {
    description:
      "Violation detail for Network Firewall for a subnet that doesn't have a Firewall Manager managed firewall in its VPC. ",
  },
)

export const NetworkFirewallMissingSubnetViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    VPC: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    TargetViolationReason: t.Optional(t.Intersect([TargetViolationReasonSchema, t.Unknown()])),
  },
  {
    description:
      "Violation detail for Network Firewall for an Availability Zone that's missing the expected Firewall Manager managed subnet.",
  },
)

export const NetworkFirewallMissingExpectedRTViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    VPC: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    CurrentRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      "Violation detail for Network Firewall for a subnet that's not associated to the expected Firewall Manager managed route table.",
  },
)

export const NetworkFirewallResourceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 128,
})

export const StatelessRuleGroupPrioritySchema = t.Integer({ minimum: 1, maximum: 65535 })

export const StatelessRuleGroupSchema = t.Object(
  {
    RuleGroupName: t.Optional(t.Intersect([NetworkFirewallResourceNameSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([StatelessRuleGroupPrioritySchema, t.Unknown()])),
  },
  {
    description:
      'Network Firewall stateless rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  },
)

export const StatelessRuleGroupListSchema = t.Array(StatelessRuleGroupSchema)

export const NetworkFirewallActionSchema = t.String({
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export const NetworkFirewallActionListSchema = t.Array(NetworkFirewallActionSchema)

export const PriorityNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const NetworkFirewallOverrideActionSchema = t.Literal('DROP_TO_ALERT')

export const NetworkFirewallStatefulRuleGroupOverrideSchema = t.Object(
  { Action: t.Optional(t.Intersect([NetworkFirewallOverrideActionSchema, t.Unknown()])) },
  {
    description:
      'The setting that allows the policy owner to change the behavior of the rule group within a policy.',
  },
)

export const StatefulRuleGroupSchema = t.Object(
  {
    RuleGroupName: t.Optional(t.Intersect([NetworkFirewallResourceNameSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([PriorityNumberSchema, t.Unknown()])),
    Override: t.Optional(
      t.Intersect([NetworkFirewallStatefulRuleGroupOverrideSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Network Firewall stateful rule group, used in a <a>NetworkFirewallPolicyDescription</a>. ',
  },
)

export const StatefulRuleGroupListSchema = t.Array(StatefulRuleGroupSchema)

export const RuleOrderSchema = t.UnionEnum(['STRICT_ORDER', 'DEFAULT_ACTION_ORDER'], {
  default: undefined,
})

export const StatefulEngineOptionsSchema = t.Object(
  { RuleOrder: t.Optional(t.Intersect([RuleOrderSchema, t.Unknown()])) },
  {
    description:
      'Configuration settings for the handling of the stateful rule groups in a Network Firewall firewall policy.',
  },
)

export const NetworkFirewallPolicyDescriptionSchema = t.Object(
  {
    StatelessRuleGroups: t.Optional(t.Intersect([StatelessRuleGroupListSchema, t.Unknown()])),
    StatelessDefaultActions: t.Optional(
      t.Intersect([NetworkFirewallActionListSchema, t.Unknown()]),
    ),
    StatelessFragmentDefaultActions: t.Optional(
      t.Intersect([NetworkFirewallActionListSchema, t.Unknown()]),
    ),
    StatelessCustomActions: t.Optional(t.Intersect([NetworkFirewallActionListSchema, t.Unknown()])),
    StatefulRuleGroups: t.Optional(t.Intersect([StatefulRuleGroupListSchema, t.Unknown()])),
    StatefulDefaultActions: t.Optional(t.Intersect([NetworkFirewallActionListSchema, t.Unknown()])),
    StatefulEngineOptions: t.Optional(t.Intersect([StatefulEngineOptionsSchema, t.Unknown()])),
  },
  { description: 'The definition of the Network Firewall firewall policy.' },
)

export const NetworkFirewallPolicyModifiedViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    CurrentPolicyDescription: t.Optional(
      t.Intersect([NetworkFirewallPolicyDescriptionSchema, t.Unknown()]),
    ),
    ExpectedPolicyDescription: t.Optional(
      t.Intersect([NetworkFirewallPolicyDescriptionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Violation detail for Network Firewall for a firewall policy that has a different <a>NetworkFirewallPolicyDescription</a> than is required by the Firewall Manager policy. ',
  },
)

export const DestinationTypeSchema = t.UnionEnum(['IPV4', 'IPV6', 'PREFIX_LIST'], {
  default: undefined,
})

export const TargetTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const RouteSchema = t.Object(
  {
    DestinationType: t.Optional(t.Intersect([DestinationTypeSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
  },
  { description: 'Describes a route in a route table.' },
)

export const RoutesSchema = t.Array(RouteSchema)

export const LengthBoundedStringListSchema = t.Array(LengthBoundedStringSchema)

export const ExpectedRouteSchema = t.Object(
  {
    IpV4Cidr: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    PrefixListId: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    IpV6Cidr: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    ContributingSubnets: t.Optional(t.Intersect([ResourceIdListSchema, t.Unknown()])),
    AllowedTargets: t.Optional(t.Intersect([LengthBoundedStringListSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  { description: 'Information about the expected route in the route table.' },
)

export const ExpectedRoutesSchema = t.Array(ExpectedRouteSchema)

export const NetworkFirewallInternetTrafficNotInspectedViolationSchema = t.Object(
  {
    SubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ViolatingRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    IsRouteTableUsedInDifferentAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CurrentFirewallSubnetRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedFirewallEndpoint: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    FirewallSubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedFirewallSubnetRoutes: t.Optional(t.Intersect([ExpectedRoutesSchema, t.Unknown()])),
    ActualFirewallSubnetRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    InternetGatewayId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    CurrentInternetGatewayRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedInternetGatewayRoutes: t.Optional(t.Intersect([ExpectedRoutesSchema, t.Unknown()])),
    ActualInternetGatewayRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      "Violation detail for the subnet for which internet traffic that hasn't been inspected.",
  },
)

export const NetworkFirewallInvalidRouteConfigurationViolationSchema = t.Object(
  {
    AffectedSubnets: t.Optional(t.Intersect([ResourceIdListSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    IsRouteTableUsedInDifferentAZ: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ViolatingRoute: t.Optional(t.Intersect([RouteSchema, t.Unknown()])),
    CurrentFirewallSubnetRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedFirewallEndpoint: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ActualFirewallEndpoint: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedFirewallSubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ActualFirewallSubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedFirewallSubnetRoutes: t.Optional(t.Intersect([ExpectedRoutesSchema, t.Unknown()])),
    ActualFirewallSubnetRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    InternetGatewayId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    CurrentInternetGatewayRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedInternetGatewayRoutes: t.Optional(t.Intersect([ExpectedRoutesSchema, t.Unknown()])),
    ActualInternetGatewayRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      "Violation detail for the improperly configured subnet route. It's possible there is a missing route table route, or a configuration that causes traffic to cross an Availability Zone boundary.",
  },
)

export const NetworkFirewallBlackHoleRouteDetectedViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ViolatingRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
  },
  {
    description:
      'Violation detail for an internet gateway route with an inactive state in the customer subnet route table or Network Firewall subnet route table.',
  },
)

export const NetworkFirewallUnexpectedFirewallRoutesViolationSchema = t.Object(
  {
    FirewallSubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ViolatingRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    FirewallEndpoint: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  { description: "Violation detail for an unexpected route that's present in a route table." },
)

export const NetworkFirewallUnexpectedGatewayRoutesViolationSchema = t.Object(
  {
    GatewayId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ViolatingRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      'Violation detail for an unexpected gateway route that’s present in a route table.',
  },
)

export const NetworkFirewallMissingExpectedRoutesViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    ExpectedRoutes: t.Optional(t.Intersect([ExpectedRoutesSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  { description: 'Violation detail for an expected route missing in Network Firewall.' },
)

export const DnsRuleGroupPrioritySchema = t.Integer({ minimum: 0, maximum: 10000 })

export const DnsRuleGroupPrioritiesSchema = t.Array(DnsRuleGroupPrioritySchema)

export const DnsRuleGroupPriorityConflictViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    ViolationTargetDescription: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    ConflictingPriority: t.Optional(t.Intersect([DnsRuleGroupPrioritySchema, t.Unknown()])),
    ConflictingPolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    UnavailablePriorities: t.Optional(t.Intersect([DnsRuleGroupPrioritiesSchema, t.Unknown()])),
  },
  {
    description:
      "A rule group that Firewall Manager tried to associate with a VPC has the same priority as a rule group that's already associated. ",
  },
)

export const DnsDuplicateRuleGroupViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    ViolationTargetDescription: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
  },
  {
    description:
      "A DNS Firewall rule group that Firewall Manager tried to associate with a VPC is already associated with the VPC and can't be associated again. ",
  },
)

export const BasicIntegerSchema = t.Integer({ minimum: -2147483648, maximum: 2147483647 })

export const DnsRuleGroupLimitExceededViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    ViolationTargetDescription: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    NumberOfRuleGroupsAlreadyAssociated: t.Optional(t.Intersect([BasicIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The VPC that Firewall Manager was applying a DNS Fireall policy to reached the limit for associated DNS Firewall rule groups. Firewall Manager tried to associate another rule group with the VPC and failed due to the limit. ',
  },
)

export const ActionTargetSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
  },
  { description: 'Describes a remediation action target.' },
)

export const EC2CreateRouteActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([ActionTargetSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([ActionTargetSchema, t.Unknown()])),
    RouteTableId: t.Intersect([ActionTargetSchema, t.Unknown()]),
  },
  { description: 'Information about the CreateRoute action in Amazon EC2.' },
)

export const EC2ReplaceRouteActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([ActionTargetSchema, t.Unknown()])),
    RouteTableId: t.Intersect([ActionTargetSchema, t.Unknown()]),
  },
  { description: 'Information about the ReplaceRoute action in Amazon EC2.' },
)

export const EC2DeleteRouteActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    DestinationCidrBlock: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    DestinationPrefixListId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    DestinationIpv6CidrBlock: t.Optional(t.Intersect([CIDRSchema, t.Unknown()])),
    RouteTableId: t.Intersect([ActionTargetSchema, t.Unknown()]),
  },
  { description: 'Information about the DeleteRoute action in Amazon EC2.' },
)

export const EC2CopyRouteTableActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    VpcId: t.Intersect([ActionTargetSchema, t.Unknown()]),
    RouteTableId: t.Intersect([ActionTargetSchema, t.Unknown()]),
  },
  { description: 'An action that copies the EC2 route table for use in remediation.' },
)

export const EC2ReplaceRouteTableAssociationActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    AssociationId: t.Intersect([ActionTargetSchema, t.Unknown()]),
    RouteTableId: t.Intersect([ActionTargetSchema, t.Unknown()]),
  },
  { description: 'Information about the ReplaceRouteTableAssociation action in Amazon EC2.' },
)

export const EC2AssociateRouteTableActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    RouteTableId: t.Intersect([ActionTargetSchema, t.Unknown()]),
    SubnetId: t.Optional(t.Intersect([ActionTargetSchema, t.Unknown()])),
    GatewayId: t.Optional(t.Intersect([ActionTargetSchema, t.Unknown()])),
  },
  {
    description:
      'The action of associating an EC2 resource, such as a subnet or internet gateway, with a route table.',
  },
)

export const EC2CreateRouteTableActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    VpcId: t.Intersect([ActionTargetSchema, t.Unknown()]),
  },
  { description: 'Information about the CreateRouteTable action in Amazon EC2.' },
)

export const FMSPolicyUpdateFirewallCreationConfigActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    FirewallCreationConfig: t.Optional(t.Intersect([ManagedServiceDataSchema, t.Unknown()])),
  },
  {
    description:
      "Contains information about the actions that you can take to remediate scope violations caused by your policy's <code>FirewallCreationConfig</code>. <code>FirewallCreationConfig</code> is an optional configuration that you can use to choose which Availability Zones Firewall Manager creates Network Firewall endpoints in.",
  },
)

export const RemediationActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    EC2CreateRouteAction: t.Optional(t.Intersect([EC2CreateRouteActionSchema, t.Unknown()])),
    EC2ReplaceRouteAction: t.Optional(t.Intersect([EC2ReplaceRouteActionSchema, t.Unknown()])),
    EC2DeleteRouteAction: t.Optional(t.Intersect([EC2DeleteRouteActionSchema, t.Unknown()])),
    EC2CopyRouteTableAction: t.Optional(t.Intersect([EC2CopyRouteTableActionSchema, t.Unknown()])),
    EC2ReplaceRouteTableAssociationAction: t.Optional(
      t.Intersect([EC2ReplaceRouteTableAssociationActionSchema, t.Unknown()]),
    ),
    EC2AssociateRouteTableAction: t.Optional(
      t.Intersect([EC2AssociateRouteTableActionSchema, t.Unknown()]),
    ),
    EC2CreateRouteTableAction: t.Optional(
      t.Intersect([EC2CreateRouteTableActionSchema, t.Unknown()]),
    ),
    FMSPolicyUpdateFirewallCreationConfigAction: t.Optional(
      t.Intersect([FMSPolicyUpdateFirewallCreationConfigActionSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about an individual action you can take to remediate a violation.' },
)

export const RemediationActionWithOrderSchema = t.Object(
  {
    RemediationAction: t.Optional(t.Intersect([RemediationActionSchema, t.Unknown()])),
    Order: t.Optional(t.Intersect([BasicIntegerSchema, t.Unknown()])),
  },
  { description: 'An ordered list of actions you can take to remediate a violation.' },
)

export const OrderedRemediationActionsSchema = t.Array(RemediationActionWithOrderSchema)

export const PossibleRemediationActionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    OrderedRemediationActions: t.Intersect([OrderedRemediationActionsSchema, t.Unknown()]),
    IsDefaultAction: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'A list of remediation actions.' },
)

export const PossibleRemediationActionListSchema = t.Array(PossibleRemediationActionSchema)

export const PossibleRemediationActionsSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([PossibleRemediationActionListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of possible remediation action lists. Each individual possible remediation action is a list of individual remediation actions.',
  },
)

export const FirewallSubnetIsOutOfScopeViolationSchema = t.Object(
  {
    FirewallSubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    SubnetAvailabilityZoneId: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  { description: 'Contains details about the firewall subnet that violates the policy scope.' },
)

export const RouteHasOutOfScopeEndpointViolationSchema = t.Object(
  {
    SubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    RouteTableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ViolatingRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    SubnetAvailabilityZoneId: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    CurrentFirewallSubnetRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    FirewallSubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    FirewallSubnetRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
    InternetGatewayId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    CurrentInternetGatewayRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    InternetGatewayRoutes: t.Optional(t.Intersect([RoutesSchema, t.Unknown()])),
  },
  { description: 'Contains details about the route endpoint that violates the policy scope.' },
)

export const ThirdPartyFirewallMissingFirewallViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    VPC: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    TargetViolationReason: t.Optional(t.Intersect([TargetViolationReasonSchema, t.Unknown()])),
  },
  {
    description:
      "The violation details about a third-party firewall's subnet that doesn't have a Firewall Manager managed firewall in its VPC.",
  },
)

export const ThirdPartyFirewallMissingSubnetViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    VPC: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    TargetViolationReason: t.Optional(t.Intersect([TargetViolationReasonSchema, t.Unknown()])),
  },
  {
    description:
      "The violation details for a third-party firewall for an Availability Zone that's missing the Firewall Manager managed subnet.",
  },
)

export const ThirdPartyFirewallMissingExpectedRouteTableViolationSchema = t.Object(
  {
    ViolationTarget: t.Optional(t.Intersect([ViolationTargetSchema, t.Unknown()])),
    VPC: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    CurrentRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    ExpectedRouteTable: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      "The violation details for a third-party firewall that's not associated with an Firewall Manager managed route table.",
  },
)

export const FirewallSubnetMissingVPCEndpointViolationSchema = t.Object(
  {
    FirewallSubnetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
    SubnetAvailabilityZoneId: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
  },
  {
    description:
      "The violation details for a firewall subnet's VPC endpoint that's deleted or missing.",
  },
)

export const ResourceViolationSchema = t.Object(
  {
    AwsVPCSecurityGroupViolation: t.Optional(
      t.Intersect([AwsVPCSecurityGroupViolationSchema, t.Unknown()]),
    ),
    AwsEc2NetworkInterfaceViolation: t.Optional(
      t.Intersect([AwsEc2NetworkInterfaceViolationSchema, t.Unknown()]),
    ),
    AwsEc2InstanceViolation: t.Optional(t.Intersect([AwsEc2InstanceViolationSchema, t.Unknown()])),
    NetworkFirewallMissingFirewallViolation: t.Optional(
      t.Intersect([NetworkFirewallMissingFirewallViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallMissingSubnetViolation: t.Optional(
      t.Intersect([NetworkFirewallMissingSubnetViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallMissingExpectedRTViolation: t.Optional(
      t.Intersect([NetworkFirewallMissingExpectedRTViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallPolicyModifiedViolation: t.Optional(
      t.Intersect([NetworkFirewallPolicyModifiedViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallInternetTrafficNotInspectedViolation: t.Optional(
      t.Intersect([NetworkFirewallInternetTrafficNotInspectedViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallInvalidRouteConfigurationViolation: t.Optional(
      t.Intersect([NetworkFirewallInvalidRouteConfigurationViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallBlackHoleRouteDetectedViolation: t.Optional(
      NetworkFirewallBlackHoleRouteDetectedViolationSchema,
    ),
    NetworkFirewallUnexpectedFirewallRoutesViolation: t.Optional(
      t.Intersect([NetworkFirewallUnexpectedFirewallRoutesViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallUnexpectedGatewayRoutesViolation: t.Optional(
      t.Intersect([NetworkFirewallUnexpectedGatewayRoutesViolationSchema, t.Unknown()]),
    ),
    NetworkFirewallMissingExpectedRoutesViolation: t.Optional(
      t.Intersect([NetworkFirewallMissingExpectedRoutesViolationSchema, t.Unknown()]),
    ),
    DnsRuleGroupPriorityConflictViolation: t.Optional(
      t.Intersect([DnsRuleGroupPriorityConflictViolationSchema, t.Unknown()]),
    ),
    DnsDuplicateRuleGroupViolation: t.Optional(
      t.Intersect([DnsDuplicateRuleGroupViolationSchema, t.Unknown()]),
    ),
    DnsRuleGroupLimitExceededViolation: t.Optional(
      t.Intersect([DnsRuleGroupLimitExceededViolationSchema, t.Unknown()]),
    ),
    PossibleRemediationActions: t.Optional(
      t.Intersect([PossibleRemediationActionsSchema, t.Unknown()]),
    ),
    FirewallSubnetIsOutOfScopeViolation: t.Optional(
      t.Intersect([FirewallSubnetIsOutOfScopeViolationSchema, t.Unknown()]),
    ),
    RouteHasOutOfScopeEndpointViolation: t.Optional(
      t.Intersect([RouteHasOutOfScopeEndpointViolationSchema, t.Unknown()]),
    ),
    ThirdPartyFirewallMissingFirewallViolation: t.Optional(
      t.Intersect([ThirdPartyFirewallMissingFirewallViolationSchema, t.Unknown()]),
    ),
    ThirdPartyFirewallMissingSubnetViolation: t.Optional(
      t.Intersect([ThirdPartyFirewallMissingSubnetViolationSchema, t.Unknown()]),
    ),
    ThirdPartyFirewallMissingExpectedRouteTableViolation: t.Optional(
      t.Intersect([ThirdPartyFirewallMissingExpectedRouteTableViolationSchema, t.Unknown()]),
    ),
    FirewallSubnetMissingVPCEndpointViolation: t.Optional(
      t.Intersect([FirewallSubnetMissingVPCEndpointViolationSchema, t.Unknown()]),
    ),
  },
  { description: 'Violation detail based on resource type.' },
)

export const ResourceViolationsSchema = t.Array(ResourceViolationSchema)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A collection of key:value pairs associated with an Amazon Web Services resource. The key:value pair can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each Amazon Web Services resource. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const ViolationDetailSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    MemberAccount: t.Intersect([AWSAccountIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    ResourceViolations: t.Intersect([ResourceViolationsSchema, t.Unknown()]),
    ResourceTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ResourceDescription: t.Optional(t.Intersect([LengthBoundedStringSchema, t.Unknown()])),
  },
  {
    description:
      'Violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.',
  },
)

export const GetViolationDetailsResponseSchema = t.Object({
  ViolationDetail: t.Optional(t.Intersect([ViolationDetailSchema, t.Unknown()])),
})

export const GetViolationDetailsRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    MemberAccount: t.Intersect([AWSAccountIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
  },
  { title: 'GetViolationDetailsRequest' },
)

export const AdminAccountSummarySchema = t.Object(
  {
    AdminAccount: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    DefaultAdmin: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OrganizationStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Contains high level information about the Firewall Manager administrator account.',
  },
)

export const AdminAccountSummaryListSchema = t.Array(AdminAccountSummarySchema)

export const ListAdminAccountsForOrganizationResponseSchema = t.Object({
  AdminAccounts: t.Optional(t.Intersect([AdminAccountSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListAdminAccountsForOrganizationRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAdminAccountsForOrganizationRequest' },
)

export const ListAdminsManagingAccountResponseSchema = t.Object({
  AdminAccounts: t.Optional(t.Intersect([AccountIdListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListAdminsManagingAccountRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAdminsManagingAccountRequest' },
)

export const AppsListDataSummarySchema = t.Object(
  {
    ListArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ListId: t.Optional(t.Intersect([ListIdSchema, t.Unknown()])),
    ListName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    AppsList: t.Optional(t.Intersect([AppsListSchema, t.Unknown()])),
  },
  { description: 'Details of the Firewall Manager applications list.' },
)

export const AppsListsDataSchema = t.Array(AppsListDataSummarySchema)

export const ListAppsListsResponseSchema = t.Object({
  AppsLists: t.Optional(t.Intersect([AppsListsDataSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListAppsListsRequestSchema = t.Object(
  {
    DefaultLists: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Intersect([PaginationMaxResultsSchema, t.Unknown()]),
  },
  { title: 'ListAppsListsRequest' },
)

export const PolicyComplianceStatusTypeSchema = t.UnionEnum(['COMPLIANT', 'NON_COMPLIANT'], {
  default: undefined,
})

export const ResourceCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const EvaluationResultSchema = t.Object(
  {
    ComplianceStatus: t.Optional(t.Intersect([PolicyComplianceStatusTypeSchema, t.Unknown()])),
    ViolatorCount: t.Optional(t.Intersect([ResourceCountSchema, t.Unknown()])),
    EvaluationLimitExceeded: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      "Describes the compliance status for the account. An account is considered noncompliant if it includes resources that are not protected by the specified policy or that don't comply with the policy.",
  },
)

export const EvaluationResultsSchema = t.Array(EvaluationResultSchema)

export const PolicyComplianceStatusSchema = t.Object(
  {
    PolicyOwner: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    PolicyName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MemberAccount: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    EvaluationResults: t.Optional(t.Intersect([EvaluationResultsSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    IssueInfoMap: t.Optional(t.Intersect([IssueInfoMapSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether the account is compliant with the specified policy. An account is considered noncompliant if it includes resources that are not protected by the policy, for WAF and Shield Advanced policies, or that are noncompliant with the policy, for security group policies.',
  },
)

export const PolicyComplianceStatusListSchema = t.Array(PolicyComplianceStatusSchema)

export const ListComplianceStatusResponseSchema = t.Object({
  PolicyComplianceStatusList: t.Optional(
    t.Intersect([PolicyComplianceStatusListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListComplianceStatusRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListComplianceStatusRequest' },
)

export const DiscoveredResourceSchema = t.Object(
  {
    URI: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  {
    description:
      "A resource in the organization that's available to be associated with a Firewall Manager resource set.",
  },
)

export const DiscoveredResourceListSchema = t.Array(DiscoveredResourceSchema)

export const ListDiscoveredResourcesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([DiscoveredResourceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const AWSAccountIdListSchema = t.Array(AWSAccountIdSchema)

export const ListDiscoveredResourcesRequestSchema = t.Object(
  {
    MemberAccountIds: t.Intersect([AWSAccountIdListSchema, t.Unknown()]),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListDiscoveredResourcesRequest' },
)

export const MemberAccountsSchema = t.Array(AWSAccountIdSchema)

export const ListMemberAccountsResponseSchema = t.Object({
  MemberAccounts: t.Optional(t.Intersect([MemberAccountsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListMemberAccountsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMemberAccountsRequest' },
)

export const PolicySummarySchema = t.Object(
  {
    PolicyArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    PolicyId: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    PolicyName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    SecurityServiceType: t.Optional(t.Intersect([SecurityServiceTypeSchema, t.Unknown()])),
    RemediationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DeleteUnusedFMManagedResources: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PolicyStatus: t.Optional(t.Intersect([CustomerPolicyStatusSchema, t.Unknown()])),
  },
  { description: 'Details of the Firewall Manager policy. ' },
)

export const PolicySummaryListSchema = t.Array(PolicySummarySchema)

export const ListPoliciesResponseSchema = t.Object({
  PolicyList: t.Optional(t.Intersect([PolicySummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListPoliciesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPoliciesRequest' },
)

export const ProtocolsListDataSummarySchema = t.Object(
  {
    ListArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ListId: t.Optional(t.Intersect([ListIdSchema, t.Unknown()])),
    ListName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    ProtocolsList: t.Optional(t.Intersect([ProtocolsListSchema, t.Unknown()])),
  },
  { description: 'Details of the Firewall Manager protocols list.' },
)

export const ProtocolsListsDataSchema = t.Array(ProtocolsListDataSummarySchema)

export const ListProtocolsListsResponseSchema = t.Object({
  ProtocolsLists: t.Optional(t.Intersect([ProtocolsListsDataSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListProtocolsListsRequestSchema = t.Object(
  {
    DefaultLists: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Intersect([PaginationMaxResultsSchema, t.Unknown()]),
  },
  { title: 'ListProtocolsListsRequest' },
)

export const ResourceSchema = t.Object(
  {
    URI: t.Intersect([IdentifierSchema, t.Unknown()]),
    AccountId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
  },
  { description: 'Details of a resource that is associated to an Firewall Manager resource set.' },
)

export const ResourceListSchema = t.Array(ResourceSchema)

export const ListResourceSetResourcesResponseSchema = t.Object({
  Items: t.Intersect([ResourceListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListResourceSetResourcesRequestSchema = t.Object(
  {
    Identifier: t.Intersect([ResourceIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListResourceSetResourcesRequest' },
)

export const ResourceSetSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([Base62IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    ResourceSetStatus: t.Optional(t.Intersect([ResourceSetStatusSchema, t.Unknown()])),
  },
  { description: 'Summarizes the resource sets used in a policy.' },
)

export const ResourceSetSummaryListSchema = t.Array(ResourceSetSummarySchema)

export const ListResourceSetsResponseSchema = t.Object({
  ResourceSets: t.Optional(t.Intersect([ResourceSetSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListResourceSetsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PaginationMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourceSetsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const FirewallPolicyIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const FirewallPolicyNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const ThirdPartyFirewallFirewallPolicySchema = t.Object(
  {
    FirewallPolicyId: t.Optional(t.Intersect([FirewallPolicyIdSchema, t.Unknown()])),
    FirewallPolicyName: t.Optional(t.Intersect([FirewallPolicyNameSchema, t.Unknown()])),
  },
  { description: "Configures the third-party firewall's firewall policy." },
)

export const ThirdPartyFirewallFirewallPoliciesSchema = t.Array(
  ThirdPartyFirewallFirewallPolicySchema,
)

export const ListThirdPartyFirewallFirewallPoliciesResponseSchema = t.Object({
  ThirdPartyFirewallFirewallPolicies: t.Optional(
    t.Intersect([ThirdPartyFirewallFirewallPoliciesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListThirdPartyFirewallFirewallPoliciesRequestSchema = t.Object(
  {
    ThirdPartyFirewall: t.Intersect([ThirdPartyFirewallSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Intersect([PaginationMaxResultsSchema, t.Unknown()]),
  },
  { title: 'ListThirdPartyFirewallFirewallPoliciesRequest' },
)

export const PutAdminAccountRequestSchema = t.Object(
  {
    AdminAccount: t.Intersect([AWSAccountIdSchema, t.Unknown()]),
    AdminScope: t.Optional(t.Intersect([AdminScopeSchema, t.Unknown()])),
  },
  { title: 'PutAdminAccountRequest' },
)

export const PutAppsListResponseSchema = t.Object({
  AppsList: t.Optional(t.Intersect([AppsListDataSchema, t.Unknown()])),
  AppsListArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
})

export const PutAppsListRequestSchema = t.Object(
  {
    AppsList: t.Intersect([AppsListDataSchema, t.Unknown()]),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutAppsListRequest' },
)

export const PutNotificationChannelRequestSchema = t.Object(
  {
    SnsTopicArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    SnsRoleName: t.Intersect([ResourceArnSchema, t.Unknown()]),
  },
  { title: 'PutNotificationChannelRequest' },
)

export const PutPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
  PolicyArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
})

export const PutPolicyRequestSchema = t.Object(
  {
    Policy: t.Intersect([PolicySchema, t.Unknown()]),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutPolicyRequest' },
)

export const PutProtocolsListResponseSchema = t.Object({
  ProtocolsList: t.Optional(t.Intersect([ProtocolsListDataSchema, t.Unknown()])),
  ProtocolsListArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
})

export const PutProtocolsListRequestSchema = t.Object(
  {
    ProtocolsList: t.Intersect([ProtocolsListDataSchema, t.Unknown()]),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutProtocolsListRequest' },
)

export const PutResourceSetResponseSchema = t.Object({
  ResourceSet: t.Intersect([ResourceSetSchema, t.Unknown()]),
  ResourceSetArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
})

export const PutResourceSetRequestSchema = t.Object(
  {
    ResourceSet: t.Intersect([ResourceSetSchema, t.Unknown()]),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutResourceSetRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagList: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const CustomerPolicyScopeIdTypeSchema = t.UnionEnum(['ACCOUNT', 'ORG_UNIT'], {
  default: undefined,
})

export const DependentServiceNameSchema = t.UnionEnum(
  ['AWSCONFIG', 'AWSWAF', 'AWSSHIELD_ADVANCED', 'AWSVPC'],
  { default: undefined },
)

export const PreviousListVersionSchema = t.String({
  pattern: '^\\d{1,2}$',
  minLength: 1,
  maxLength: 2,
})
