import { t } from 'elysia'

export const ArchivedQueryParamParamsSchema = t.Boolean()

export const AttachmentPathGidParamsSchema = t.String()

export const AuditLogActorGidParamsSchema = t.String()

export const AuditLogActorTypeParamsSchema = t.UnionEnum(
  ['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'],
  { default: undefined },
)

export const AuditLogEndAtParamsSchema = t.Date()

export const AuditLogEventTypeParamsSchema = t.String()

export const AuditLogResourceGidParamsSchema = t.String()

export const AuditLogStartAtParamsSchema = t.Date()

export const CompletedSinceParamsSchema = t.String()

export const CustomFieldPathGidParamsSchema = t.String()

export const FieldsParamsSchema = t.Array(t.String())

export const GoalPathGidParamsSchema = t.String()

export const GoalRelationshipPathGidParamsSchema = t.String()

export const JobPathGidParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const MemberParamsSchema = t.String()

export const MessagePathGidParamsSchema = t.String()

export const OffsetParamsSchema = t.String()

export const OrganizationExportPathGidParamsSchema = t.String()

export const ParentParamsSchema = t.String()

export const PortfolioMembershipPathGidParamsSchema = t.String()

export const PortfolioPathGidParamsSchema = t.String()

export const PortfolioQueryParamParamsSchema = t.String()

export const PrettyParamsSchema = t.Boolean()

export const ProjectBriefPathGidParamsSchema = t.String()

export const ProjectMembershipPathGidParamsSchema = t.String()

export const ProjectPathGidParamsSchema = t.String()

export const ProjectStatusPathGidParamsSchema = t.String()

export const ProjectTemplatePathGidParamsSchema = t.String()

export const SectionPathGidParamsSchema = t.String()

export const StatusPathGidParamsSchema = t.String()

export const StoryPathGidParamsSchema = t.String()

export const TagPathGidParamsSchema = t.String()

export const TaskPathGidParamsSchema = t.String()

export const TeamMembershipPathGidParamsSchema = t.String()

export const TeamPathGidParamsSchema = t.String()

export const TeamQueryParamParamsSchema = t.String()

export const TimePeriodPathGidParamsSchema = t.String()

export const UserPathGidParamsSchema = t.String()

export const UserQueryParamParamsSchema = t.String()

export const UserTaskListPathGidParamsSchema = t.String()

export const WebhookPathGidParamsSchema = t.String()

export const WorkspaceMembershipPathGidParamsSchema = t.String()

export const WorkspacePathGidParamsSchema = t.String()

export const WorkspaceQueryParamParamsSchema = t.String()
