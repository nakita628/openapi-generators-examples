import { t, type UnwrapSchema } from 'elysia'

export const CreateChannelModel = { postCreate_channelBody: t.Object({}) } as const

export type CreateChannelModel = {
  [k in keyof typeof CreateChannelModel]: UnwrapSchema<(typeof CreateChannelModel)[k]>
}
