import { t, type UnwrapSchema } from 'elysia'
import { MultiSearchParametersSchema } from '../../components/schemas'

export const MultiSearchModel = {
  multiSearchQuery: t.Object({ multiSearchParameters: MultiSearchParametersSchema }),
} as const

export type MultiSearchModel = {
  [k in keyof typeof MultiSearchModel]: UnwrapSchema<(typeof MultiSearchModel)[k]>
}
