import { t, type UnwrapSchema } from 'elysia'

export const HackathonsModel = {
  GETHackathonsComingFormatQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
} as const

export type HackathonsModel = {
  [k in keyof typeof HackathonsModel]: UnwrapSchema<(typeof HackathonsModel)[k]>
}
