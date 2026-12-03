import { t } from 'elysia'

export const ACLPolicyNameParamParamsSchema = t.String()

export const ACLTokenAccessorParamParamsSchema = t.String()

export const AllParamParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AllocIDParamParamsSchema = t.String()

export const AllocNoShutdownDelayParamParamsSchema = t.Boolean()

export const AllocationResourcesParamParamsSchema = t.Boolean()

export const AllocationsTasksStatesParamParamsSchema = t.Boolean()

export const DeploymentIDParamParamsSchema = t.String()

export const EvalIDParamParamsSchema = t.String()

export const IdempotencyTokenParamParamsSchema = t.String()

export const IndexHeaderParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const JobAllocationsParamParamsSchema = t.Boolean()

export const JobDiffsParamParamsSchema = t.Boolean()

export const JobGlobalParamParamsSchema = t.Boolean()

export const JobNameParamParamsSchema = t.String()

export const JobPurgeParamParamsSchema = t.Boolean()

export const MetricsFormatParamParamsSchema = t.String()

export const NamespaceNameParamParamsSchema = t.String()

export const NamespaceParamParamsSchema = t.String()

export const NextTokenParamParamsSchema = t.String()

export const NodeIdParamParamsSchema = t.String()

export const NodeResourcesParamParamsSchema = t.Boolean()

export const NomadTokenHeaderParamsSchema = t.String()

export const PerPageParamParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PluginIDParamParamsSchema = t.String()

export const PrefixParamParamsSchema = t.String()

export const QuotaSpecNameParamParamsSchema = t.String()

export const RegionParamParamsSchema = t.String()

export const ScalingPolicyIDParamParamsSchema = t.String()

export const SnapshotIDParamParamsSchema = t.String()

export const StaleParamParamsSchema = t.String()

export const VariableCASParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const VariablePathParamsSchema = t.String()

export const VolumeActionParamParamsSchema = t.String()

export const VolumeForceParamParamsSchema = t.String()

export const VolumeIDParamParamsSchema = t.String()

export const VolumeNodeIDParamParamsSchema = t.String()

export const VolumeNodeParamParamsSchema = t.String()

export const VolumePluginIDParamParamsSchema = t.String()

export const VolumeTypeParamParamsSchema = t.String()

export const WaitParamParamsSchema = t.String()
