import { t, type UnwrapSchema } from 'elysia'

export const SendsModel = {
  sendAnalyticsQuery: t.Object({
    campaign_id: t.Optional(t.String({ example: '{{campaign_identifier}}' })),
    send_id: t.Optional(t.String({ example: '{{send_identifier}}' })),
    length: t.Optional(t.String({ example: '30' })),
    ending_at: t.Optional(t.String({ example: '2014-12-10T23:59:59-05:00' })),
  }),
} as const

export type SendsModel = { [k in keyof typeof SendsModel]: UnwrapSchema<(typeof SendsModel)[k]> }
