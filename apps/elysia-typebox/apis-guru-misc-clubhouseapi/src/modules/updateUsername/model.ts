import { t, type UnwrapSchema } from 'elysia'

export const UpdateUsernameModel = { postUpdate_usernameBody: t.Object({}) } as const

export type UpdateUsernameModel = {
  [k in keyof typeof UpdateUsernameModel]: UnwrapSchema<(typeof UpdateUsernameModel)[k]>
}
