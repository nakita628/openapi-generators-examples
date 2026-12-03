import { t, type UnwrapSchema } from 'elysia'

export const LeaveChannelModel = { postLeave_channelBody: t.Object({}) } as const

export type LeaveChannelModel = {
  [k in keyof typeof LeaveChannelModel]: UnwrapSchema<(typeof LeaveChannelModel)[k]>
}
