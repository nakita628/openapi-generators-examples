import { t, type UnwrapSchema } from 'elysia'
import { PlanSchema } from '../../components/schemas'

export const PlansModel = { getPlansResponse200: t.Array(PlanSchema) } as const

export type PlansModel = { [k in keyof typeof PlansModel]: UnwrapSchema<(typeof PlansModel)[k]> }
