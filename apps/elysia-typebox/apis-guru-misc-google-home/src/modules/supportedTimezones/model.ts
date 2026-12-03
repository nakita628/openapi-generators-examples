import { t, type UnwrapSchema } from 'elysia'
import { Example14Schema } from '../../components/schemas'

export const SupportedTimezonesModel = { TimezonesResponse200: t.Array(Example14Schema) } as const

export type SupportedTimezonesModel = {
  [k in keyof typeof SupportedTimezonesModel]: UnwrapSchema<(typeof SupportedTimezonesModel)[k]>
}
