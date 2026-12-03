import { t, type UnwrapSchema } from 'elysia'

export const OpinionsModel = { postOpinionsBody: t.String() } as const

export type OpinionsModel = {
  [k in keyof typeof OpinionsModel]: UnwrapSchema<(typeof OpinionsModel)[k]>
}
