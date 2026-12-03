import { t, type UnwrapSchema } from 'elysia'

export const SpecialEventsModel = {
  listSpecialEventsQuery: t.Object({
    startDate: t.Optional(t.Date({ example: '2023-02-23' })),
    endDate: t.Optional(t.Date({ example: '2023-04-18' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 1 })),
    limit: t.Optional(t.Integer({ maximum: 30, example: 15, default: 10 })),
  }),
  getSpecialEventParams: t.Object({
    eventId: t.String({ format: 'uuid', example: 'dad4bce8-f5cb-4078-a211-995864315e39' }),
  }),
  deleteSpecialEventParams: t.Object({
    eventId: t.String({ format: 'uuid', example: 'dad4bce8-f5cb-4078-a211-995864315e39' }),
  }),
  updateSpecialEventParams: t.Object({
    eventId: t.String({ format: 'uuid', example: 'dad4bce8-f5cb-4078-a211-995864315e39' }),
  }),
} as const

export type SpecialEventsModel = {
  [k in keyof typeof SpecialEventsModel]: UnwrapSchema<(typeof SpecialEventsModel)[k]>
}
