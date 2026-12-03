import { t, type UnwrapSchema } from 'elysia'

export const SendModel = {
  SendPostHeaders: t.Object({ 'content-type': t.String(), accept: t.String() }),
  SendPostResponse500: t.Unknown(),
} as const

export type SendModel = { [k in keyof typeof SendModel]: UnwrapSchema<(typeof SendModel)[k]> }
