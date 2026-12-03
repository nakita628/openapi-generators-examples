import { t, type UnwrapSchema } from 'elysia'

export const ChannelModel = {
  listChannelsQuery: t.Object({
    platformId: t.Optional(t.String({ default: 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3' })),
    regionId: t.Optional(t.String({ default: 'afa4f624-da9b-54ce-b514-570345dbbdce' })),
    aliases: t.Optional(t.Boolean({ default: true })),
    date: t.Optional(t.String({ pattern: 'date', default: '2018-09-15' })),
    scheduleStart: t.Optional(t.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' })),
    scheduleEnd: t.Optional(t.String({ pattern: 'date-time', default: '2015-05-06T00:00:00' })),
    scheduleUpdatedSince: t.Optional(
      t.String({ pattern: 'date-time', default: '2015-05-05T00:00:00' }),
    ),
  }),
  listChannelsResponse200: t.Object({}),
  getChannelParams: t.Object({ channelId: t.String() }),
  getChannelQuery: t.Object({ aliases: t.Optional(t.Boolean({ default: true })) }),
  getChannelResponse200: t.Object({}),
} as const

export type ChannelModel = {
  [k in keyof typeof ChannelModel]: UnwrapSchema<(typeof ChannelModel)[k]>
}
