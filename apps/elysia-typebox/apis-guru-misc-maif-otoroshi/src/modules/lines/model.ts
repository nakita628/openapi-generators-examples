import { t, type UnwrapSchema } from 'elysia'
import { ServiceSchema } from '../../components/schemas'

export const LinesModel = {
  servicesForALineParams: t.Object({ line: t.String() }),
  servicesForALineResponse200: t.Array(ServiceSchema),
} as const

export type LinesModel = { [k in keyof typeof LinesModel]: UnwrapSchema<(typeof LinesModel)[k]> }
