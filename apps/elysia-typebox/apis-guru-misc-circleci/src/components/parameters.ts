import { t } from 'elysia'

export const BranchParamsSchema = t.String()

export const BuildNumParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const EnvvarNameParamsSchema = t.String()

export const FilterParamsSchema = t.UnionEnum(['completed', 'successful', 'failed', 'running'], {
  default: undefined,
})

export const FingerprintParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ maximum: 100, default: 30 })

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const ProjectParamsSchema = t.String()

export const UsernameParamsSchema = t.String()
