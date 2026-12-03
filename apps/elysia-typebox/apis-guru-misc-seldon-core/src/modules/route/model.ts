import { t, type UnwrapSchema } from 'elysia'
import { SeldonMessageSchema } from '../../components/schemas'

export const RouteModel = {
  Route2Query: t.Object({ json: SeldonMessageSchema }),
  RouteBody: t.Object({ json: t.Optional(SeldonMessageSchema) }),
} as const

export type RouteModel = { [k in keyof typeof RouteModel]: UnwrapSchema<(typeof RouteModel)[k]> }
