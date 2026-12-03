import { t, type UnwrapSchema } from 'elysia'

export const ResultsModel = {
  results_readParams: t.Object({ result_file_id: t.String() }),
} as const

export type ResultsModel = {
  [k in keyof typeof ResultsModel]: UnwrapSchema<(typeof ResultsModel)[k]>
}
