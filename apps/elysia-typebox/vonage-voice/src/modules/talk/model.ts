import { t, type UnwrapSchema } from 'elysia'

export const TalkModel = {
  startTalkParams: t.Object({ uuid: t.String() }),
  stopTalkParams: t.Object({ uuid: t.String() }),
} as const

export type TalkModel = { [k in keyof typeof TalkModel]: UnwrapSchema<(typeof TalkModel)[k]> }
