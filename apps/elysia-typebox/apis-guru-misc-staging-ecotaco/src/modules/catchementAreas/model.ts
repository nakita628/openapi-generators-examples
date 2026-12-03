import { t, type UnwrapSchema } from 'elysia'

export const CatchementAreasModel = {
  ListAllCatchementAreasHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  GetACatchementAreaParams: t.Object({ id: t.Number() }),
  GetACatchementAreaHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
} as const

export type CatchementAreasModel = {
  [k in keyof typeof CatchementAreasModel]: UnwrapSchema<(typeof CatchementAreasModel)[k]>
}
