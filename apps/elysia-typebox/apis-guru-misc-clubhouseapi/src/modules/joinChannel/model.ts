import { t, type UnwrapSchema } from 'elysia'

export const JoinChannelModel = { postJoin_channelBody: t.Object({}) } as const

export type JoinChannelModel = {
  [k in keyof typeof JoinChannelModel]: UnwrapSchema<(typeof JoinChannelModel)[k]>
}
