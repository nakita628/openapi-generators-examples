import { t } from 'elysia'

export const ProjectParamsSchema = t.String()

export const KeyIdParamsSchema = t.String()

export const AigatewaykeylistIncludeRevokedParamsSchema = t.Boolean()

export const AigatewaykeylistIncludeExpiredParamsSchema = t.Boolean()

export const AigatewaykeylistCursorParamsSchema = t.String()

export const AigatewaykeylistLimitParamsSchema = t.Integer({ minimum: 30, maximum: 999 })

export const AigatewaykeylistOrderByParamsSchema = t.UnionEnum(['asc', 'desc'], {
  default: undefined,
})

export const AigatewaykeylistOwnerUserIdParamsSchema = t.String()

export const AigatewaykeylistOwnerTypeParamsSchema = t.UnionEnum(['human', 'application_user'], {
  default: undefined,
})

export const AigatewaykeyownerlistCursorParamsSchema = t.String()

export const AigatewaykeyownerlistLimitParamsSchema = t.Integer({ minimum: 30, maximum: 999 })

export const AigatewaykeyownerlistOrderByParamsSchema = t.UnionEnum(['asc', 'desc'], {
  default: undefined,
})

export const OrganizationIdParamsSchema = t.String()

export const AigatewayorganizationkeylistProjectNameParamsSchema = t.String()

export const AigatewayorganizationkeylistOwnerUserIdParamsSchema = t.String()

export const AigatewayorganizationkeylistOwnerTypeParamsSchema = t.UnionEnum(
  ['human', 'application_user'],
  { default: undefined },
)

export const AigatewayorganizationkeylistIncludeRevokedParamsSchema = t.Boolean()

export const AigatewayorganizationkeylistIncludeExpiredParamsSchema = t.Boolean()

export const OwnerUserIdParamsSchema = t.String()

export const AigatewayusagegetKeyIdParamsSchema = t.String()

export const AigatewayusagegetStartingTimeParamsSchema = t.String()

export const AigatewayusagegetEndingTimeParamsSchema = t.String()

export const AigatewayusagegetGranularityParamsSchema = t.UnionEnum(['minute', 'hour', 'day'], {
  default: 'day',
})

export const AccountIdParamsSchema = t.String()

export const AccountAuthenticationMethodIdParamsSchema = t.String()

export const CardIdParamsSchema = t.String()

export const ProjectNameParamsSchema = t.String()

export const TeamIdParamsSchema = t.String()

export const UserEmailParamsSchema = t.String()

export const InviteVerificationCodeParamsSchema = t.String()

export const UserIdParamsSchema = t.String()

export const TokenPrefixParamsSchema = t.String()

export const AuthenticationMethodIdParamsSchema = t.String()

export const DomainIdParamsSchema = t.String()

export const BillingGroupIdParamsSchema = t.String()

export const BillinggroupfeebreakdownaggregateSinceParamsSchema = t.String()

export const BillinggroupfeebreakdowndownloadSinceParamsSchema = t.String()

export const InvoiceNumberParamsSchema = t.String()

export const BillinggroupinvoicecsvgetCookieParamsSchema = t.String()

export const BillinggroupinvoicecsvgetProjectParamsSchema = t.String()

export const DownloadCookieParamsSchema = t.String()

export const AddressIdParamsSchema = t.String()

export const ListprojectcloudsSortByProximityParamsSchema = t.Boolean({ default: true })

export const TenantParamsSchema = t.String()

export const CustomCloudEnvironmentIdParamsSchema = t.String()

export const UserGroupIdParamsSchema = t.String()

export const KafkaconnectcustomconnectorslistPluginNameParamsSchema = t.String()

export const PluginClassNameParamsSchema = t.String()

export const PluginNameParamsSchema = t.String()

export const PluginFileIdParamsSchema = t.String()

export const OrganizationbillinggrouplistCursorParamsSchema = t.String()

export const OrganizationbillinggrouplistLimitParamsSchema = t.Integer({
  minimum: 30,
  maximum: 999,
})

export const OrganizationbillinginvoicelistBillingGroupIdsParamsSchema = t.Array(t.Unknown())

export const OrganizationbillinginvoicelistStateParamsSchema = t.Array(t.Unknown())

export const OrganizationbillinginvoicelistStartingDateParamsSchema = t.String()

export const OrganizationbillinginvoicelistEndingDateParamsSchema = t.String()

export const OrganizationemissionsgetProjectIdParamsSchema = t.Array(t.Unknown())

export const OrganizationemissionsgetBillingGroupIdParamsSchema = t.Array(t.Unknown())

export const OrganizationemissionsgetStartingTimeParamsSchema = t.String()

export const OrganizationemissionsgetEndingTimeParamsSchema = t.String()

export const OrganizationemissionsgetGranularityParamsSchema = t.UnionEnum(['day', 'month'], {
  default: undefined,
})

export const OrganizationemissionsgetGroupByParamsSchema = t.UnionEnum(
  ['none', 'project', 'billing_group'],
  { default: undefined },
)

export const PaymentMethodIdParamsSchema = t.String()

export const OrganizationVpcIdParamsSchema = t.String()

export const PeeringConnectionIdParamsSchema = t.String()

export const OrganizationdeleteRecursiveParamsSchema = t.Boolean()

export const AccessIdParamsSchema = t.String()

export const OrganizationgovernanceaccesslistCursorParamsSchema = t.String()

export const OrganizationgovernanceaccesslistLimitParamsSchema = t.Integer({
  minimum: 30,
  maximum: 999,
})

export const OrganizationgovernanceaccesslistResourceNameParamsSchema = t.String()

export const OrganizationgovernanceaccesslistOwnerUserGroupIdParamsSchema = t.String()

export const ProjectIdParamsSchema = t.String()

export const OrganizationprojectslistBillingGroupIdParamsSchema = t.String()

export const ServiceIdParamsSchema = t.String()

export const VcsIntegrationIdParamsSchema = t.String()

export const RemoteRepositoryIdParamsSchema = t.String()

export const VcsintegrationrepositorybranchlistCursorParamsSchema = t.String()

export const VcsintegrationrepositorybranchlistLimitParamsSchema = t.Integer({
  minimum: 30,
  maximum: 100,
})

export const CommitShaParamsSchema = t.String()

export const VcsintegrationrepositorylistCursorParamsSchema = t.String()

export const VcsintegrationrepositorylistLimitParamsSchema = t.Integer({
  minimum: 30,
  maximum: 100,
})

export const VcsintegrationrepositorylistSearchParamsSchema = t.String({ maxLength: 256 })

export const ResourceTypeParamsSchema = t.UnionEnum(
  ['project', 'organization', 'organization_unit'],
  { default: undefined },
)

export const ResourceIdParamsSchema = t.String()

export const FileFormatParamsSchema = t.String()

export const InvitedEmailParamsSchema = t.String()

export const ServiceTypeParamsSchema = t.String()

export const ServicePlanParamsSchema = t.String()

export const CloudParamsSchema = t.String()

export const ProjectVpcIdParamsSchema = t.String()

export const PeerCloudAccountParamsSchema = t.String()

export const PeerVpcParamsSchema = t.String()

export const PeerRegionParamsSchema = t.String()

export const PeerResourceGroupParamsSchema = t.String()

export const CmkIdParamsSchema = t.String()

export const ServiceNameParamsSchema = t.String()

export const DatabaseParamsSchema = t.String()

export const UserUuidParamsSchema = t.String()

export const ServiceclickhousequerystatsLimitParamsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  default: 100,
})

export const ServiceclickhousequerystatsOffsetParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 0,
})

export const ServiceclickhousequerystatsOrderByParamsSchema = t.UnionEnum(
  [
    'calls:asc',
    'calls:desc',
    'min_time:asc',
    'min_time:desc',
    'max_time:asc',
    'max_time:desc',
    'mean_time:asc',
    'mean_time:desc',
    'p95_time:asc',
    'p95_time:desc',
    'stddev_time:asc',
    'stddev_time:desc',
    'total_time:asc',
    'total_time:desc',
  ],
  { default: 'total_time:desc' },
)

export const RoleUuidParamsSchema = t.String()

export const ApplicationIdParamsSchema = t.String()

export const DeploymentIdParamsSchema = t.String()

export const ApplicationVersionIdParamsSchema = t.String()

export const JobIdParamsSchema = t.String()

export const KafkaAclIdParamsSchema = t.String()

export const ConnectorNameParamsSchema = t.String()

export const TaskIdParamsSchema = t.String()

export const ServicekafkaquotadeleteClientIdParamsSchema = t.String()

export const ServicekafkaquotadeleteUserParamsSchema = t.String()

export const ServicekafkaquotadescribeClientIdParamsSchema = t.String()

export const ServicekafkaquotadescribeUserParamsSchema = t.String()

export const TopicNameParamsSchema = t.String()

export const SchemaRegistryAclIdParamsSchema = t.String()

export const SubjectNameParamsSchema = t.String()

export const VersionIdParamsSchema = t.String()

export const SchemaIdParamsSchema = t.String()

export const SourceClusterParamsSchema = t.String()

export const TargetClusterParamsSchema = t.String()

export const AgentIdParamsSchema = t.String()

export const ScheduleIdParamsSchema = t.String()

export const EnvironmentParamsSchema = t.String()

export const SessionIdParamsSchema = t.String()

export const ManagedagentssessionlistLimitParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 100,
})

export const IndexPatternParamsSchema = t.String()

export const RepositoryNameParamsSchema = t.String()

export const SnapshotNameParamsSchema = t.String()

export const PoolNameParamsSchema = t.String()

export const ListserviceversionsVisibleUntilParamsSchema = t.UnionEnum(
  ['end-of-availability', 'end-of-life'],
  { default: 'end-of-availability' },
)

export const DbnameParamsSchema = t.String()

export const ServicedatabaselistMaxitemsParamsSchema = t.Integer({
  maximum: 9007199254740991,
  default: 250,
})

export const ServicedatabaselistAfterParamsSchema = t.String()

export const ServicegetIncludeSecretsParamsSchema = t.Boolean()

export const ServicelistIncludeSecretsParamsSchema = t.Boolean()

export const PrivatelinkConnectionIdParamsSchema = t.String()

export const ServiceupdateAllowUncleanPoweroffParamsSchema = t.Boolean({ default: true })

export const ServiceUsernameParamsSchema = t.String()

export const ServiceusergetIncludeSecretsParamsSchema = t.Boolean()

export const IntegrationIdParamsSchema = t.String()

export const IntegrationEndpointIdParamsSchema = t.String()

export const ServiceintegrationendpointgetIncludeSecretsParamsSchema = t.Boolean()

export const StaticIpAddressIdParamsSchema = t.String()

export const StepIdParamsSchema = t.String({ minLength: 36, maxLength: 36 })

export const UpgradepipelinesteplistCursorParamsSchema = t.String()

export const UpgradepipelinesteplistLimitParamsSchema = t.Integer({ minimum: 30, maximum: 999 })

export const UpgradepipelinesteplistSourceProjectNameParamsSchema = t.String({ maxLength: 63 })

export const UpgradepipelinesteplistSourceServiceNameParamsSchema = t.String({ maxLength: 36 })

export const UpgradepipelinesteplistDestinationProjectNameParamsSchema = t.String({ maxLength: 63 })

export const UpgradepipelinesteplistDestinationServiceNameParamsSchema = t.String({ maxLength: 36 })

export const MemberUserIdParamsSchema = t.String()

export const OrganizationuserlistIncludeApplicationUsersParamsSchema = t.Boolean()

export const UserAuthenticationMethodIdParamsSchema = t.String()

export const VerificationCodeParamsSchema = t.String()

export const CreditCodeParamsSchema = t.String()

export const ReferralCodeParamsSchema = t.String()
