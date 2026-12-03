import { t, type UnwrapSchema } from 'elysia'

export const JustListenModel = {
  justListenHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type JustListenModel = {
  [k in keyof typeof JustListenModel]: UnwrapSchema<(typeof JustListenModel)[k]>
}
