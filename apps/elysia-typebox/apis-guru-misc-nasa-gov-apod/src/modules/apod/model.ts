import { t, type UnwrapSchema } from 'elysia'

export const ApodModel = {
  getApodQuery: t.Object({ date: t.Optional(t.String()), hd: t.Optional(t.Boolean()) }),
  getApodResponse200: t.Array(t.Unknown()),
} as const

export type ApodModel = { [k in keyof typeof ApodModel]: UnwrapSchema<(typeof ApodModel)[k]> }
