import { t, type UnwrapSchema } from 'elysia'
import { DriverSchema } from '../../components/schemas'

export const DriversModel = {
  DriversParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  DriversResponse200: t.Array(DriverSchema),
} as const

export type DriversModel = {
  [k in keyof typeof DriversModel]: UnwrapSchema<(typeof DriversModel)[k]>
}
