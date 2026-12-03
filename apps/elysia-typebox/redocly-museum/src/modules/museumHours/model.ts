import { t, type UnwrapSchema } from 'elysia'

export const MuseumHoursModel = {
  getMuseumHoursQuery: t.Object({
    startDate: t.Optional(t.Date({ example: '2023-02-23' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 1 })),
    limit: t.Optional(t.Integer({ maximum: 30, example: 15, default: 10 })),
  }),
} as const

export type MuseumHoursModel = {
  [k in keyof typeof MuseumHoursModel]: UnwrapSchema<(typeof MuseumHoursModel)[k]>
}
