import { t } from 'elysia'

export const ViewParamsSchema = t.UnionEnum(['MINIMAL', 'BASIC', 'FULL'], { default: 'MINIMAL' })
