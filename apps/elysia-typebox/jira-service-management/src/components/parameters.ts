import { t } from 'elysia'

export const XB3ParentspanidParamsSchema = t.String()

export const XB3SampledParamsSchema = t.UnionEnum(['0', '1'], { default: undefined })

export const XB3SpanidParamsSchema = t.String()

export const XB3TraceidParamsSchema = t.String()
