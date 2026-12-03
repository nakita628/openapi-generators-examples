import { t } from 'elysia'

export const ClaimsParamsSchema = t.String()

export const OrgIDParamsSchema = t.String({ format: 'uuid' })

export const ProjectIDParamsSchema = t.String({ format: 'uuid' })

export const ContextParamsSchema = t.String()

export const DecisionIDParamsSchema = t.String()

export const OwnerIDParamsSchema = t.String()

export const OwnerIdQueryParamsSchema = t.String({ format: 'uuid' })

export const OwnerSlugQueryParamsSchema = t.String()

export const OwnerTypeQueryParamsSchema = t.UnionEnum(['account', 'organization'], {
  default: undefined,
})

export const PageTokenParamsSchema = t.String()

export const ContextIdParamsSchema = t.String({ format: 'uuid' })

export const EnvVarNameParamsSchema = t.String()

export const RestrictionIdParamsSchema = t.String()

export const JobIdParamsSchema = t.String({ format: 'uuid' })

export const ProviderParamsSchema = t.UnionEnum(['github', 'gh', 'bitbucket', 'bb', 'circleci'], {
  default: undefined,
})

export const OrganizationParamsSchema = t.String()

export const ProjectParamsSchema = t.String()

export const JobNumberParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ProviderNoGitlabParamsSchema = t.UnionEnum(
  ['github', 'gh', 'bitbucket', 'bb', 'circleci'],
  { default: undefined },
)

export const PipelineIdParamsSchema = t.String({ format: 'uuid' })

export const ProjectIdParamsSchema = t.String()

export const PipelineDefinitionIdParamsSchema = t.String()

export const TriggerIdParamsSchema = t.String()

export const OrgIdParamsSchema = t.String()

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const LimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UserIdParamsSchema = t.String()

export const PaginationLimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const GroupIdParamsSchema = t.String({ format: 'uuid' })

export const UsageExportJobIdParamsSchema = t.String({ format: 'uuid' })

export const NamespaceParamsSchema = t.String()

export const NameParamsSchema = t.String()

export const OrbIdParamsSchema = t.String({ format: 'uuid' })

export const VersionParamsSchema = t.String()

export const NamespaceNameParamsSchema = t.String()

export const NamespacePathParamsSchema = t.String()

export const NamePathParamsSchema = t.String()

export const ScopeIdQueryParamsSchema = t.String({ format: 'uuid' })

export const ScopeTypeQueryParamsSchema = t.Literal('project')

export const IsEnabledQueryParamsSchema = t.Boolean()

export const WebhookIdParamsSchema = t.String({ format: 'uuid' })

export const OrgIdQueryParamsSchema = t.String({ format: 'uuid' })

export const OtelExporterIdParamsSchema = t.String({ format: 'uuid' })

export const PageSizeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const EnvironmentIdParamsSchema = t.String({ format: 'uuid' })

export const ProjectIdQueryParamsSchema = t.String({ format: 'uuid' })

export const ComponentIdParamsSchema = t.String()

export const EnvironmentIdQueryParamsSchema = t.String({ format: 'uuid' })

export const WorkflowIdParamsSchema = t.String({ format: 'uuid' })
