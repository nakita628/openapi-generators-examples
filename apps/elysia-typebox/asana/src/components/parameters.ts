import { t } from 'elysia'

export const FieldsParamsSchema = t.Array(t.String())

export const PrettyParamsSchema = t.Boolean()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SearchLimitParamsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const OffsetParamsSchema = t.String()

export const ArchivedQueryParamParamsSchema = t.Boolean()

export const AccessRequestGidParamsSchema = t.String()

export const AgentPathGidParamsSchema = t.String()

export const AttachmentPathGidParamsSchema = t.String()

export const BudgetPathGidParamsSchema = t.String()

export const CustomFieldPathGidParamsSchema = t.String()

export const CustomIdParamsSchema = t.String()

export const CustomTypeGidParamsSchema = t.String()

export const CustomTypeQueryParamParamsSchema = t.String()

export const GoalPathGidParamsSchema = t.String()

export const GoalRelationshipPathGidParamsSchema = t.String()

export const JobPathGidParamsSchema = t.String()

export const MembershipPathGidParamsSchema = t.String()

export const OrganizationExportPathGidParamsSchema = t.String()

export const ProjectBriefPathGidParamsSchema = t.String()

export const ProjectPathGidParamsSchema = t.String()

export const ProjectQueryParamParamsSchema = t.String()

export const ProjectTemplatePathGidParamsSchema = t.String()

export const ProjectMembershipPathGidParamsSchema = t.String()

export const ProjectPortfolioSettingPathGidParamsSchema = t.String()

export const ProjectStatusPathGidParamsSchema = t.String()

export const RatePathGidParamsSchema = t.String()

export const StatusUpdatePathGidParamsSchema = t.String()

export const PortfolioPathGidParamsSchema = t.String()

export const PortfolioMembershipPathGidParamsSchema = t.String()

export const PortfolioQueryParamParamsSchema = t.String()

export const RuleTriggerPathGidParamsSchema = t.String()

export const SectionPathGidParamsSchema = t.String()

export const StoryPathGidParamsSchema = t.String()

export const TargetQueryParamParamsSchema = t.String()

export const TagPathGidParamsSchema = t.String()

export const TaskPathGidParamsSchema = t.String()

export const TaskTemplatePathGidParamsSchema = t.String()

export const TeamPathGidParamsSchema = t.String()

export const TeamQueryParamParamsSchema = t.String()

export const TeamMembershipPathGidParamsSchema = t.String()

export const ReleasePathGidParamsSchema = t.String()

export const TeamspacePathGidParamsSchema = t.String()

export const CodingAgentSessionPathGidParamsSchema = t.String()

export const LabelPathGidParamsSchema = t.String()

export const TicketPathGidParamsSchema = t.String()

export const TimePeriodPathGidParamsSchema = t.String()

export const TimeTrackingCategoryPathGidParamsSchema = t.String()

export const TimeTrackingEntryPathGidParamsSchema = t.String()

export const TimesheetApprovalStatusPathGidParamsSchema = t.String()

export const TodoPathGidParamsSchema = t.String()

export const UserQueryParamParamsSchema = t.String()

export const UserPathGidParamsSchema = t.String()

export const UserTaskListPathGidParamsSchema = t.String()

export const WebhookPathGidParamsSchema = t.String()

export const WorkspacePathGidParamsSchema = t.String()

export const WorkspaceQueryParamParamsSchema = t.String()

export const WorkspaceMembershipPathGidParamsSchema = t.String()

export const AuditLogStartAtParamsSchema = t.Date()

export const AuditLogEndAtParamsSchema = t.Date()

export const AuditLogEventTypeParamsSchema = t.String()

export const AuditLogActorTypeParamsSchema = t.UnionEnum(
  ['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'],
  { default: undefined },
)

export const AuditLogActorGidParamsSchema = t.String()

export const AuditLogResourceGidParamsSchema = t.String()

export const CompletedSinceParamsSchema = t.String()

export const StoryResourceSubtypeParamsSchema = t.Literal('comment_added')

export const StorySortAscendingParamsSchema = t.Boolean({ default: true })

export const StoryCreatedAfterParamsSchema = t.Date()

export const MemberParamsSchema = t.String()

export const MessagePathGidParamsSchema = t.String()

export const OooEntryPathGidParamsSchema = t.String()

export const AllocationPathGidParamsSchema = t.String()

export const RolePathGidParamsSchema = t.String()

export const TablePathGidParamsSchema = t.String()

export const RecordPathGidParamsSchema = t.String()

export const AiStudioStartAtParamsSchema = t.Date()

export const AiStudioEndAtParamsSchema = t.Date()

export const AiStudioSeatStateParamsSchema = t.UnionEnum(['active', 'revoked'], {
  default: undefined,
})

export const AiStudioDivisionGidParamsSchema = t.String()
