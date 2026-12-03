import { t, type UnwrapSchema } from 'elysia'

export const ImportsModel = {
  GetImportParams: t.Object({ id: t.String({ writeOnly: true }) }),
} as const

export type ImportsModel = {
  [k in keyof typeof ImportsModel]: UnwrapSchema<(typeof ImportsModel)[k]>
}
