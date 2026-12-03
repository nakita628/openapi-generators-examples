import { t, type UnwrapSchema } from 'elysia'

export const PushRevocationModel = {
  postByRealmPushRevocationParams: t.Object({ realm: t.String() }),
} as const

export type PushRevocationModel = {
  [k in keyof typeof PushRevocationModel]: UnwrapSchema<(typeof PushRevocationModel)[k]>
}
