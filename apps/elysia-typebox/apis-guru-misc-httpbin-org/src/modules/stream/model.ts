import { t, type UnwrapSchema } from 'elysia'

export const StreamModel = {
  getStreamByNParams: t.Object({ n: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type StreamModel = { [k in keyof typeof StreamModel]: UnwrapSchema<(typeof StreamModel)[k]> }
