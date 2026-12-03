import { t, type UnwrapSchema } from 'elysia'
import { ZoneRulesSchema } from '../../components/schemas'

export const NotQuiteCircularModel = {
  postNotQuiteCircularBody: t.Object({ rules: t.Optional(ZoneRulesSchema) }),
} as const

export type NotQuiteCircularModel = {
  [k in keyof typeof NotQuiteCircularModel]: UnwrapSchema<(typeof NotQuiteCircularModel)[k]>
}
