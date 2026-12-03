import { t, type UnwrapSchema } from 'elysia'

export const ModerationModel = {
  GetUserDetailsParams: t.Object({ userId: t.String() }),
  GetUserDetailsQuery: t.Object({ accessToken: t.String() }),
} as const

export type ModerationModel = {
  [k in keyof typeof ModerationModel]: UnwrapSchema<(typeof ModerationModel)[k]>
}
