import { t } from 'elysia'
import { AutomationActionsActionClassificationEnumSchema } from './schemas'

export const HeaderAcceptParamsSchema = t.String({
  default: 'application/vnd.pagerduty+json;version=2',
})

export const HeaderContentTypeParamsSchema = t.Literal('application/json', {
  default: 'application/json',
})

export const HeaderAuthorizationParamsSchema = t.String({
  pattern: '^Bearer [A-Za-z0-9\\-._~+/]+=*$',
})

export const HeaderMCPAcceptParamsSchema = t.Literal('application/json, text/event-stream')

export const AuditSinceParamsSchema = t.Date()

export const AuditUntilParamsSchema = t.Date()

export const AuditRootResourceTypesParamsSchema = t.UnionEnum(
  ['users', 'teams', 'schedules', 'escalation_policies', 'services', 'ip_allow_lists'],
  { example: 'users', default: undefined },
)

export const AuditActorTypeParamsSchema = t.UnionEnum(
  ['user_reference', 'api_key_reference', 'app_reference'],
  { example: 'user_reference', default: undefined },
)

export const AuditActorIdParamsSchema = t.String({ example: 'P123456' })

export const AuditMethodTypeParamsSchema = t.UnionEnum(
  ['browser', 'oauth', 'api_token', 'identity_provider', 'other'],
  {
    description:
      'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
    default: undefined,
  },
)

export const AuditMethodTruncatedTokenParamsSchema = t.String({ example: '3xyz' })

export const AuditActionsParamsSchema = t.UnionEnum(['create', 'update', 'delete'], {
  description: 'The action executed on the aggregate\n',
  default: undefined,
})

export const OffsetLimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OffsetOffsetParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OffsetTotalParamsSchema = t.Boolean({ default: false })

export const StatusPageLimitParamsSchema = t.Integer({ minimum: 0, maximum: 100, default: 100 })

export const StatusPageOffsetParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 0,
})

export const AutomationActionsNameParamsSchema = t.String()

export const AutomationActionsRunnersIncludeParamsSchema = t.Array(
  t.Literal('associated_actions', { example: 'associated_actions' }),
  { uniqueItems: true },
)

export const AutomationActionsRunnerIdParamsSchema = t.String()

export const AutomationActionsClassificationParamsSchema =
  AutomationActionsActionClassificationEnumSchema

export const AutomationActionsActionTypeParamsSchema = t.UnionEnum(
  ['script', 'process_automation'],
  { example: 'process_automation', default: undefined },
)

export const AutomationActionsTeamIdParamsSchema = t.String()

export const AutomationActionsServiceIdParamsSchema = t.String()

export const AutomationActionsInvocationStateParamsSchema = t.UnionEnum(
  ['prepared', 'created', 'sent', 'queued', 'running', 'aborted', 'completed', 'error', 'unknown'],
  {
    example: 'sent',
    description:
      'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
    default: undefined,
  },
)

export const AutomationActionsNotInvocationStateParamsSchema = t.Unknown()

export const AutomationActionsIncidentIdParamsSchema = t.String({ example: 'Q2LAR4ADCXC8IB' })

export const AutomationActionsActionIdParamsSchema = t.String({
  example: '01DAW70HK24JZORNE0P9C2V1L9',
})

export const IncidentListLimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IncidentTypeIdOrNameParamsSchema = t.String()

export const IncidentTypeIdOrNameDubParamsSchema = t.String()

export const IncidentTypeListFilterParamsSchema = t.UnionEnum(['enabled', 'disabled', 'all'], {
  default: 'enabled',
})

export const IncidentReviewsLimitParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 25 })

export const IncidentReviewsCreatedSinceParamsSchema = t.Date()

export const IncidentReviewsCreatedUntilParamsSchema = t.Date()

export const IncidentReviewsStatusParamsSchema = t.Array(
  t.UnionEnum(['started', 'in_review', 'completed'], { default: undefined }),
)

export const IncidentReviewsStatusNotParamsSchema = t.Array(
  t.UnionEnum(['started', 'in_review', 'completed'], { default: undefined }),
)

export const IncidentReviewsStatusNotEmptyParamsSchema = t.Boolean()

export const IncidentReviewsHasOpenActionItemsParamsSchema = t.Boolean()

export const IncidentReviewActionItemsAssigneeParamsSchema = t.Array(t.String())

export const IncidentReviewActionItemsAssigneeNotParamsSchema = t.Array(t.String())

export const IncidentReviewActionItemsAssigneeNotEmptyParamsSchema = t.Boolean()

export const IncidentReviewActionItemsStatusParamsSchema = t.Array(t.String())

export const IncidentReviewActionItemsStatusNotParamsSchema = t.Array(t.String())

export const IncidentReviewActionItemsStatusNotEmptyParamsSchema = t.Boolean()

export const PastIncidentsLimitParamsSchema = t.Integer({ minimum: 1, maximum: 999, default: 5 })

export const PastIncidentsTotalParamsSchema = t.Boolean({ default: false })

export const CursorLimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CursorCursorParamsSchema = t.String()

export const EarlyAccessAnalyticsParamsSchema = t.Literal('analytics-v2', {
  default: 'analytics-v2',
})

export const EarlyAccessBisParamsSchema = t.String({ default: 'business-impact-early-access' })

export const EarlyAccessStatusDashboardsParamsSchema = t.String({ default: 'status-dashboards' })

export const WebhooksFilterTypeParamsSchema = t.UnionEnum(['account', 'service', 'team'], {
  default: undefined,
})

export const WebhooksFilterIdParamsSchema = t.String()

export const OauthDelegationIdParamsSchema = t.String()

export const OauthDelegationStatusParamsSchema = t.UnionEnum(['issued', 'revoked'], {
  default: undefined,
})

export const OauthDelegationTypeParamsSchema = t.UnionEnum(['mobile', 'web'], {
  default: undefined,
})

export const OauthDelegationFilterTypeParamsSchema = t.UnionEnum(['mobile', 'web', 'integration'], {
  default: undefined,
})

export const OauthDelegationUserIdParamsSchema = t.String()

export const OauthDelegationRequestedAtEndParamsSchema = t.Date()

export const OauthClientIdParamsSchema = t.String({ example: 'AGMEB7F7YJYELCPG4Y5YWMYGXE' })

export const IdParamsSchema = t.String()

export const IdsParamsSchema = t.String()

export const ResponderIdParamsSchema = t.String()

export const EntityTypeParamsSchema = t.UnionEnum(['users', 'teams', 'escalation_policies'], {
  default: undefined,
})

export const BusinessServiceIdParamsSchema = t.String()

export const TeamIdParamsSchema = t.String()

export const TeamUserIdParamsSchema = t.String()

export const TeamEscalationPolicyIdParamsSchema = t.String()

export const EscalationPolicyEscalationRuleIdParamsSchema = t.String()

export const ImpactsAdditionalFieldsParamsSchema = t.UnionEnum(
  ['services.highest_impacting_priority', 'total_impacted_count'],
  { default: undefined },
)

export const IncludeAddonParamsSchema = t.Literal('services')

export const IncludeEscalationPolicyParamsSchema = t.UnionEnum(
  ['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'],
  { default: undefined },
)

export const IncludeDeprecatedParamsSchema = t.Boolean({ default: false })

export const IncludeLogEntryParamsSchema = t.UnionEnum(
  ['incidents', 'services', 'channels', 'teams'],
  { default: undefined },
)

export const IncludeUserParamsSchema = t.UnionEnum(
  ['contact_methods', 'notification_rules', 'teams', 'subdomains'],
  { default: undefined },
)

export const IncludeUserDetailParamsSchema = t.UnionEnum(
  ['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'],
  { default: undefined },
)

export const IncludeMaintenanceWindowParamsSchema = t.UnionEnum(['teams', 'services', 'users'], {
  default: undefined,
})

export const IncludeTeamsParamsSchema = t.Literal('privileges')

export const IncludeTeamsMembersParamsSchema = t.Literal('users')

export const IncludeTriggersParamsSchema = t.Literal('triggers')

export const SortByEscalationPolicyParamsSchema = t.UnionEnum(['name', 'name:asc', 'name:desc'], {
  default: 'name',
})

export const SortByServiceParamsSchema = t.UnionEnum(['name', 'name:asc', 'name:desc'], {
  default: 'name',
})

export const ScheduleOverflowParamsSchema = t.Boolean({ default: false })

export const ScheduleOverrideIdParamsSchema = t.String()

export const TeamIdsParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const TimeZoneParamsSchema = t.String()

export const IncidentListTimeZoneParamsSchema = t.String()

export const ScheduleTimeZoneParamsSchema = t.String()

export const ScheduleListTimeZoneParamsSchema = t.String()

export const SessionConfigurationTypeParamsSchema = t.UnionEnum(['mobile', 'web'], {
  default: undefined,
})

export const OptionalSessionConfigurationTypeParamsSchema = t.UnionEnum(['mobile', 'web'], {
  default: undefined,
})

export const ServiceIdParamsSchema = t.String()

export const ServicesParamsSchema = t.Array(t.String())

export const IntegrationIdParamsSchema = t.String()

export const IntegrationIdsParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const LogEntryIsOverviewParamsSchema = t.Boolean({ default: false })

export const SinceParamsSchema = t.Date()

export const UntilParamsSchema = t.Date()

export const UrlSlugParamsSchema = t.String()

export const DateRangeParamsSchema = t.Literal('all')

export const IncidentKeyParamsSchema = t.String()

export const IncidentServicesParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const IncidentAssignedToUserParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const IncidentUrgenciesParamsSchema = t.UnionEnum(['high', 'low'], { default: undefined })

export const FromHeaderParamsSchema = t.String({ format: 'email' })

export const OptionalFromHeaderParamsSchema = t.String({ format: 'email' })

export const UserContactMethodIdParamsSchema = t.String()

export const UserNotificationRuleIdParamsSchema = t.String()

export const UserStatusUpdateNotificationRuleIdParamsSchema = t.String()

export const OncallHandoffNotificationRuleIdParamsSchema = t.String()

export const SessionIdParamsSchema = t.String()

export const TypeParamsSchema = t.String()

export const AlertKeyParamsSchema = t.String()

export const ResponsePlayIdParamsSchema = t.String()

export const QueryParamsSchema = t.String()

export const TagQueryParamsSchema = t.String()

export const AddonServicesParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const AddonFilterParamsSchema = t.UnionEnum(['full_page_addon', 'incident_show_addon'], {
  default: undefined,
})

export const ChangeSinceParamsSchema = t.Date()

export const ChangeUntilParamsSchema = t.Date()

export const UserIdsEscalationPoliciesParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const ExtensionObjectIdParamsSchema = t.String()

export const ExtensionSchemaIdParamsSchema = t.String()

export const IncludeExtensionsParamsSchema = t.UnionEnum(
  ['extension_objects', 'extension_schemas'],
  { default: undefined },
)

export const IncludeExtensionsIdParamsSchema = t.UnionEnum(
  ['extension_schemas', 'extension_objects', 'temporarily_disabled'],
  { default: undefined },
)

export const IncludeIncidentWorkflowChildrenParamsSchema = t.UnionEnum(['steps', 'team'], {
  default: undefined,
})

export const StatusesIncidentsParamsSchema = t.UnionEnum(
  ['triggered', 'acknowledged', 'resolved'],
  { default: undefined },
)

export const SortByIncidentsParamsSchema = t.Array(t.String(), { maxItems: 2, uniqueItems: true })

export const IncludeIncidentsParamsSchema = t.UnionEnum(
  [
    'acknowledgers',
    'agents',
    'assignees',
    'conference_bridge',
    'escalation_policies',
    'first_trigger_log_entries',
    'priorities',
    'services',
    'teams',
    'users',
  ],
  { default: undefined },
)

export const IncludeIncidentParamsSchema = t.UnionEnum(
  [
    'acknowledgers',
    'agents',
    'assignees',
    'conference_bridge',
    'custom_fields',
    'escalation_policies',
    'first_trigger_log_entries',
    'priorities',
    'services',
    'teams',
    'users',
  ],
  { default: undefined },
)

export const SinceIncidentsParamsSchema = t.String()

export const UntilIncidentsParamsSchema = t.String()

export const StatusesIncidentAlertsParamsSchema = t.UnionEnum(['triggered', 'resolved'], {
  default: undefined,
})

export const SortByIncidentAlertsParamsSchema = t.UnionEnum(
  [
    'created_at',
    'resolved_at',
    'created_at:asc',
    'created_at:desc',
    'resolved_at:asc',
    'resolved_at:desc',
  ],
  { default: undefined },
)

export const IncludeIncidentAlertsParamsSchema = t.UnionEnum(
  ['services', 'first_trigger_log_entries', 'incidents'],
  { default: undefined },
)

export const AlertIdParamsSchema = t.String()

export const StatusesIncidentCountParamsSchema = t.UnionEnum(
  ['triggered', 'acknowledged', 'resolved', 'any', 'all'],
  { default: undefined },
)

export const FilterMaintenanceWindowsParamsSchema = t.UnionEnum(
  ['past', 'future', 'ongoing', 'open', 'all'],
  { default: undefined },
)

export const SinceNotificationsParamsSchema = t.Date()

export const UntilNotificationsParamsSchema = t.Date()

export const FilterNotificationsParamsSchema = t.UnionEnum(
  ['sms_notification', 'email_notification', 'phone_notification', 'push_notification'],
  { default: undefined },
)

export const IncludeNotificationsParamsSchema = t.Literal('users')

export const IncludeOncallsParamsSchema = t.UnionEnum(
  ['escalation_policies', 'users', 'schedules'],
  { default: undefined },
)

export const UserIdsOncallsParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const EscalationPolicyIdsOncallsParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const ScheduleIdsOncallsParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const SinceOncallsParamsSchema = t.Date()

export const UntilOncallsParamsSchema = t.Date()

export const EarliestOncallsParamsSchema = t.Boolean()

export const FilterForManualRunParamsSchema = t.Boolean()

export const RuleIdParamsSchema = t.String()

export const SinceSchedulesParamsSchema = t.Date()

export const UntilSchedulesParamsSchema = t.Date()

export const EditableSchedulesParamsSchema = t.Boolean()

export const OverflowSchedulesParamsSchema = t.Boolean()

export const IncludeServicesParamsSchema = t.UnionEnum(
  ['escalation_policies', 'teams', 'integrations', 'auto_pause_notifications_parameters'],
  { default: undefined },
)

export const ServiceNameParamsSchema = t.String()

export const IncludeServicesIdParamsSchema = t.UnionEnum(
  ['escalation_policies', 'teams', 'auto_pause_notifications_parameters', 'integrations'],
  { default: undefined },
)

export const IncludeServicesIntegrationsParamsSchema = t.UnionEnum(['services', 'vendors'], {
  default: undefined,
})

export const ReassignmentTeamParamsSchema = t.String()

export const IncludeNotificationRulesParamsSchema = t.Literal('contact_methods')

export const AdditionalDetailsParamsSchema = t.Literal('incident')

export const IncludeSchedulesParamsSchema = t.UnionEnum(
  ['schedule_layers', 'overrides_subschedule', 'final_schedule'],
  { default: undefined },
)

export const IncludeNextOncallForUserParamsSchema = t.String()

export const SortByEventOrchestrationParamsSchema = t.UnionEnum(
  ['name:asc', 'name:desc', 'routes:asc', 'routes:desc', 'created_at:asc', 'created_at:desc'],
  { default: 'name:asc' },
)

export const EventOrchestrationIdParamsSchema = t.String()

export const EventOrchestrationIntegrationIdParamsSchema = t.String()

export const EventOrchestrationCacheVariableIdParamsSchema = t.String()

export const UrgencyParamsSchema = t.UnionEnum(['high', 'low', 'all'], { default: undefined })

export const TemplateQueryParamsSchema = t.String()

export const TemplateTypeParamsSchema = t.String({ default: 'status_update' })

export const SortByTemplateParamsSchema = t.UnionEnum(
  ['name', 'name:asc', 'name:desc', 'created_at', 'created_at:asc', 'created_at:desc'],
  { default: 'created_at:asc' },
)

export const ScheduleIdParamsSchema = t.String()

export const ScheduleSinceParamsSchema = t.Date()

export const ScheduleUntilParamsSchema = t.Date()

export const PausedIncidentReportsServiceIdParamsSchema = t.String({ example: 'P123456' })

export const PausedIncidentReportsSuspendedByParamsSchema = t.UnionEnum(['auto_pause', 'rules'], {
  default: undefined,
})

export const TriggersFilterWorkflowIdParamsSchema = t.String({ example: 'P4RG7YW' })

export const TriggersFilterWorkflowNameContainsParamsSchema = t.String({ example: 'High Priority' })

export const TriggersFilterIncidentIdParamsSchema = t.String({ example: 'Q2LAR4ADCXC8IB' })

export const TriggersFilterServiceIdParamsSchema = t.String({ example: 'P4RG7YW' })

export const TriggersFilterTriggerTypeParamsSchema = t.UnionEnum(
  ['manual', 'conditional', 'incident_type'],
  { default: undefined },
)

export const TriggersFilterIsDisabledParamsSchema = t.Boolean()

export const TriggersPathTriggerIdParamsSchema = t.String()

export const TriggersPathServiceIdParamsSchema = t.String()

export const TriggersPathTriggerTypeParamsSchema = t.UnionEnum(['manual', 'conditional'], {
  default: undefined,
})

export const TriggersSortByParamsSchema = t.UnionEnum(
  [
    'workflow_id',
    'workflow_id asc',
    'workflow_id desc',
    'workflow_name',
    'workflow_name asc',
    'workflow_name desc',
  ],
  { default: undefined },
)

export const ActionsFilterKeywordParamsSchema = t.String({ example: 'slack' })

export const NoteIdParamsSchema = t.String()

export const EnablementFeatureNameParamsSchema = t.Literal('aiops')

export const IncludeCustomfieldsFieldParamsSchema = t.Literal('field_options')

export const IncludeCustomfieldsFieldConfigurationParamsSchema = t.Literal('fields')

export const FieldIdParamsSchema = t.String()

export const FieldOptionIdParamsSchema = t.String()

export const FieldConfigurationIdParamsSchema = t.String()

export const IncludeRulesetMigratedMetadataParamsSchema = t.Literal('migrated_metadata')

export const ActiveStandardParamsSchema = t.Boolean()

export const ResourceIdStandardParamsSchema = t.String()

export const ResourceTypeStandardParamsSchema = t.Literal('technical_services')

export const ResourceIdsStandardParamsSchema = t.Array(t.String())

export const IdStandardParamsSchema = t.String()

export const QueryResourceTypeStandardParamsSchema = t.Literal('technical_service')

export const OffsetAfterParamsSchema = t.String()

export const OffsetBeforeParamsSchema = t.String()

export const StatusPageIdParamsSchema = t.String()

export const StatusPageTypeParamsSchema = t.UnionEnum(['public', 'private', 'audience_specific'], {
  default: undefined,
})

export const StatusPageImpactIdParamsSchema = t.String()

export const StatusPageImpactPostTypeParamsSchema = t.UnionEnum(['incident', 'maintenance'], {
  default: undefined,
})

export const StatusPagePostUpdateIdParamsSchema = t.String()

export const StatusPagePostUpdateReviewedStatusParamsSchema = t.UnionEnum(
  ['approved', 'not_reviewed'],
  { default: undefined },
)

export const StatusPagePostIdParamsSchema = t.String()

export const StatusPagePostTypeParamsSchema = t.UnionEnum(['incident', 'maintenance'], {
  default: undefined,
})

export const StatusPagePostReviewedStatusParamsSchema = t.UnionEnum(['approved', 'not_reviewed'], {
  default: undefined,
})

export const StatusPagePostStatusParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const StatusPagePostIncludeParamsSchema = t.Array(t.Literal('status_page_post_update'))

export const StatusPageServiceIdParamsSchema = t.String()

export const StatusPageSeverityIdParamsSchema = t.String()

export const StatusPageSeverityPostTypeParamsSchema = t.UnionEnum(['incident', 'maintenance'], {
  default: undefined,
})

export const StatusPageStatusIdParamsSchema = t.String()

export const StatusPageStatusPostTypeParamsSchema = t.UnionEnum(['incident', 'maintenance'], {
  default: undefined,
})

export const StatusPageSubscriptionIdParamsSchema = t.String()

export const StatusPageSubscriptionStatusParamsSchema = t.UnionEnum(
  ['active', 'pending', 'suspended'],
  { default: undefined },
)

export const StatusPageSubscriptionChannelParamsSchema = t.UnionEnum(
  ['webhook', 'email', 'slack'],
  { default: undefined },
)

export const ApplicationParamsSchema = t.Array(t.String({ example: 'incident_workflows' }), {
  uniqueItems: true,
})

export const WorkflowIntegrationsIntegrationIdParamsSchema = t.String()

export const NameParamsSchema = t.String({ example: 'PagerDuty' })

export const SreMemoriesServiceIdParamsSchema = t.String()

export const SreMemoriesIncidentIdParamsSchema = t.String()

export const SreMemoriesTypeParamsSchema = t.UnionEnum(
  ['runbook', 'service_profile', 'incident_playbook'],
  { default: undefined },
)

export const SreMemoriesLimitParamsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  default: '20 - incident_summary',
})

export const ScheduleV3IdParamsSchema = t.String()

export const ScheduleV3RotationIdParamsSchema = t.String()

export const ScheduleV3EventIdParamsSchema = t.String()

export const ScheduleV3CustomShiftIdParamsSchema = t.String()

export const ScheduleV3OverrideIdParamsSchema = t.String()

export const ScheduleV3SinceParamsSchema = t.Date()

export const ScheduleV3UntilParamsSchema = t.Date()

export const ScheduleV3TimeZoneParamsSchema = t.String()

export const ScheduleV3OverflowParamsSchema = t.Boolean({ default: false })

export const ScheduleV3IncludeParamsSchema = t.Array(
  t.UnionEnum(['final_schedule', 'users'], { default: undefined }),
)

export const ScheduleV3LimitRotationsEventsParamsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  default: 100,
})

export const ScheduleV3LimitSchedulesParamsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  default: 25,
})

export const ScheduleV3UserIdParamsSchema = t.String()

export const ScheduleV3OffsetParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 0,
})

export const ScheduleV3SinceRequiredParamsSchema = t.Date()

export const ScheduleV3UntilRequiredParamsSchema = t.Date()

export const RecommendationActionsParamsSchema = t.Array(
  t.UnionEnum(['suppress', 'severity', 'priority'], { default: undefined }),
  { uniqueItems: true },
)

export const RecommendationLimitParamsSchema = t.Integer({ minimum: 1, maximum: 50, default: 25 })

export const RecommendationServiceIdQueryParamsSchema = t.String()

export const RecommendationServiceIdsParamsSchema = t.Array(t.String(), { uniqueItems: true })

export const RecommendationIdParamsSchema = t.String()

export const RecommendationRuleIdParamsSchema = t.String()

export const EventEnrichmentIdParamsSchema = t.String()

export const EnrichmentAssociationTypeParamsSchema = t.UnionEnum(
  ['service', 'event_orchestration'],
  { default: undefined },
)

export const EnrichmentIncludeParamsSchema = t.Array(t.Literal('privileges'))

export const EnrichmentSchemaIdParamsSchema = t.String({ format: 'uuid' })

export const EnrichmentRecordIdParamsSchema = t.String()

export const EnrichmentCsvFilenameParamsSchema = t.String()

export const EnrichmentRecordsLimitParamsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  default: 100,
})

export const EnrichmentRecordsCursorParamsSchema = t.String()

export const ServicenowIntegrationIdParamsSchema = t.String()

export const ServicenowTableIdParamsSchema = t.String()

export const ServicenowCredentialsIdParamsSchema = t.String()

export const ScribeTranscriptFormatParamsSchema = t.UnionEnum(['enhanced', 'raw'], {
  default: 'enhanced',
})
