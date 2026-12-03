import { t, type UnwrapSchema } from 'elysia'

export const OneOfWithTypeModel = {
  postOneOfWithTypeBody: t.Object({ event: t.Optional(t.Union([t.Unknown(), t.Unknown()])) }),
} as const

export type OneOfWithTypeModel = {
  [k in keyof typeof OneOfWithTypeModel]: UnwrapSchema<(typeof OneOfWithTypeModel)[k]>
}
