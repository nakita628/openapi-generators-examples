import { t, type UnwrapSchema } from 'elysia'
import { Example15Schema } from '../../components/schemas'

export const SupportedLocalesModel = { LocalesResponse200: t.Array(Example15Schema) } as const

export type SupportedLocalesModel = {
  [k in keyof typeof SupportedLocalesModel]: UnwrapSchema<(typeof SupportedLocalesModel)[k]>
}
