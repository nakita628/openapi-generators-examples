import { t } from 'elysia'

export const ApiKeyParamParamsSchema = t.String()

export const GenreIdParamParamsSchema = t.String({ examples: [93] })

export const QueryParamParamsSchema = t.String({ examples: ['star wars'] })

export const SafeModeParamParamsSchema = t.UnionEnum([0, 1], { examples: [0], default: 0 })
