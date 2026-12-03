import { t, type UnwrapSchema } from 'elysia'

export const GetCreateChannelTargetsModel = {
  postGet_create_channel_targetsBody: t.Object({}),
} as const

export type GetCreateChannelTargetsModel = {
  [k in keyof typeof GetCreateChannelTargetsModel]: UnwrapSchema<
    (typeof GetCreateChannelTargetsModel)[k]
  >
}
