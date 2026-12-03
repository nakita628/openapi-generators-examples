import { t, type UnwrapSchema } from 'elysia'

export const StreamModel = {
  startStreamParams: t.Object({ uuid: t.String() }),
  stopStreamParams: t.Object({ uuid: t.String() }),
} as const

export type StreamModel = { [k in keyof typeof StreamModel]: UnwrapSchema<(typeof StreamModel)[k]> }
