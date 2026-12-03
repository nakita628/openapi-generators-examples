import { t, type UnwrapSchema } from 'elysia'

export const PassportsModel = {
  getPassportsByIdParams: t.Object({ id: t.String() }),
  postPassportsByIdParams: t.Object({ id: t.String() }),
  postPassportsByIdBody: t.Unknown(),
} as const

export type PassportsModel = {
  [k in keyof typeof PassportsModel]: UnwrapSchema<(typeof PassportsModel)[k]>
}
