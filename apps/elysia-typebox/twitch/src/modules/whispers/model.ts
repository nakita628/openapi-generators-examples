import { t, type UnwrapSchema } from 'elysia'

export const WhispersModel = {
  sendWhisperQuery: t.Object({ from_user_id: t.String(), to_user_id: t.String() }),
} as const

export type WhispersModel = {
  [k in keyof typeof WhispersModel]: UnwrapSchema<(typeof WhispersModel)[k]>
}
