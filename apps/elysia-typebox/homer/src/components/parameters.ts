import { t } from 'elysia'

export const UserIdParamsSchema = t.String({ format: 'uuid' })

export const SessionIdParamsSchema = t.String()

export const ProviderParamsSchema = t.String()

export const MessageIdParamsSchema = t.String()

export const ExportIdParamsSchema = t.String()

export const DashboardIdParamsSchema = t.String()

export const MappingIdParamsSchema = t.String()

export const HepsubIdParamsSchema = t.String()

export const AliasIdParamsSchema = t.String()

export const AuthTokenIdParamsSchema = t.String()

export const AgentSubIdParamsSchema = t.String()

export const CategoryParamsSchema = t.String()

export const FromParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ToParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const PageLimitParamsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const PageCursorParamsSchema = t.String()

export const SortParamsSchema = t.String()

export const SearchParamsSchema = t.String()

export const FilterTransactionIdParamsSchema = t.String()

export const FilterSrcIpParamsSchema = t.String()

export const FilterDstIpParamsSchema = t.String()

export const FilterProtocolParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FilterMethodParamsSchema = t.String()

export const FilterUsernameParamsSchema = t.String()

export const FilterEmailParamsSchema = t.String()

export const FilterUserGroupParamsSchema = t.String()

export const FilterEnabledParamsSchema = t.Boolean()

export const FilterAliasParamsSchema = t.String()

export const FilterIpParamsSchema = t.String()

export const FilterCaptureIdParamsSchema = t.String()

export const FilterMappingProfileParamsSchema = t.String()

export const FilterHepIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FilterHepAliasParamsSchema = t.String()

export const FilterTokenNameParamsSchema = t.String()

export const FilterTokenActiveParamsSchema = t.Boolean()

export const FilterAgentTypeParamsSchema = t.String()

export const FilterAgentNodeParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const CursorParamsSchema = t.String()
