import { t } from 'elysia'

export const ConnectionIDParamsSchema = t.String()

export const ContinuationTokenParamsSchema = t.String()

export const DAGIDParamsSchema = t.String()

export const DAGRunIDParamsSchema = t.String()

export const DatasetURIParamsSchema = t.String()

export const EventLogIDParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FileTokenParamsSchema = t.String()

export const FilterDatasetIDParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FilterDurationGTEParamsSchema = t.Number()

export const FilterDurationLTEParamsSchema = t.Number()

export const FilterEndDateGTEParamsSchema = t.Date()

export const FilterEndDateLTEParamsSchema = t.Date()

export const FilterExecutionDateGTEParamsSchema = t.Date()

export const FilterExecutionDateLTEParamsSchema = t.Date()

export const FilterMapIndexParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FilterPoolParamsSchema = t.Array(t.String())

export const FilterQueueParamsSchema = t.Array(t.String())

export const FilterSourceDAGIDParamsSchema = t.String()

export const FilterSourceMapIndexParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FilterSourceRunIDParamsSchema = t.String()

export const FilterSourceTaskIDParamsSchema = t.String()

export const FilterStartDateGTEParamsSchema = t.Date()

export const FilterStartDateLTEParamsSchema = t.Date()

export const FilterStateParamsSchema = t.Array(t.String())

export const FilterTagsParamsSchema = t.Array(t.String())

export const FullContentParamsSchema = t.Boolean()

export const ImportErrorIDParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const MapIndexParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OnlyActiveParamsSchema = t.Boolean({ default: true })

export const OrderByParamsSchema = t.String()

export const PageLimitParamsSchema = t.Integer({ maximum: 9007199254740991, default: 100 })

export const PageOffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const PoolNameParamsSchema = t.String()

export const RoleNameParamsSchema = t.String()

export const TaskIDParamsSchema = t.String()

export const TaskTryNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UpdateMaskParamsSchema = t.Array(t.String())

export const UsernameParamsSchema = t.String()

export const VariableKeyParamsSchema = t.String()

export const XComKeyParamsSchema = t.String()
