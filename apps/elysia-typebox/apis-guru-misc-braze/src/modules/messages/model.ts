import { t, type UnwrapSchema } from 'elysia'

export const MessagesModel = {
  getUpcomingScheduledCampaignsAndCanvasesQuery: t.Object({
    end_time: t.Optional(t.String({ example: '2018-09-01T00:00:00-04:00' })),
  }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
