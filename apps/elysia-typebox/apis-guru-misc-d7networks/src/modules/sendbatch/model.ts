import { t, type UnwrapSchema } from 'elysia'

export const SendbatchModel = {
  SendbatchPostHeaders: t.Object({ 'content-type': t.String(), accept: t.String() }),
} as const

export type SendbatchModel = {
  [k in keyof typeof SendbatchModel]: UnwrapSchema<(typeof SendbatchModel)[k]>
}
