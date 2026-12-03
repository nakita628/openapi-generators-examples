import { t, type UnwrapSchema } from 'elysia'

export const ContributeJsonModel = {
  contributeResponse200: t.Record(t.String(), t.Unknown(), { title: 'SchemaNode' }),
} as const

export type ContributeJsonModel = {
  [k in keyof typeof ContributeJsonModel]: UnwrapSchema<(typeof ContributeJsonModel)[k]>
}
