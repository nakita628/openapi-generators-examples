import { t } from 'elysia'

export const MatchModeParamParamsSchema = t.UnionEnum(['literal', 'regexp'], { default: 'regexp' })

export const QueryParamParamsSchema = t.String()
