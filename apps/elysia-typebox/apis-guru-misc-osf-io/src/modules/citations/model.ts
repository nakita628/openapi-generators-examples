import { t, type UnwrapSchema } from 'elysia'

export const CitationsModel = {
  citations_styles_readParams: t.Object({ style_id: t.String() }),
} as const

export type CitationsModel = {
  [k in keyof typeof CitationsModel]: UnwrapSchema<(typeof CitationsModel)[k]>
}
