import { t, type UnwrapSchema } from 'elysia'

export const GetlistenoireModel = {
  getListeNoireQuery: t.Object({ keyid: t.String(), getListeNoire: t.Literal('1') }),
  getListeNoireResponse200: t.File(),
} as const

export type GetlistenoireModel = {
  [k in keyof typeof GetlistenoireModel]: UnwrapSchema<(typeof GetlistenoireModel)[k]>
}
