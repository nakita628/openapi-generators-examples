import { t, type UnwrapSchema } from 'elysia'

export const SessionsModel = {
  appSessionsByTimeQuery: t.Object({
    length: t.Optional(t.String({ example: '14' })),
    unit: t.Optional(t.String({ example: 'day' })),
    ending_at: t.Optional(t.String({ example: '2018-06-28T23:59:59-5:00' })),
    app_id: t.Optional(t.String({ example: '{{app_identifier}}' })),
    segment_id: t.Optional(t.String({ example: '{{segment_identifier}}' })),
  }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
