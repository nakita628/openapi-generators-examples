import { t, type UnwrapSchema } from 'elysia'

export const DocgenBatchesModel = {
  postDocgenBatchesV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type DocgenBatchesModel = {
  [k in keyof typeof DocgenBatchesModel]: UnwrapSchema<(typeof DocgenBatchesModel)[k]>
}
