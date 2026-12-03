import { t, type UnwrapSchema } from 'elysia'

export const InterferenceModel = {
  interferenceQuery: t.Object({ network: t.String(), name: t.String() }),
} as const

export type InterferenceModel = {
  [k in keyof typeof InterferenceModel]: UnwrapSchema<(typeof InterferenceModel)[k]>
}
