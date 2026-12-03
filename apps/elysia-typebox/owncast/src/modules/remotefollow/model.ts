import { t, type UnwrapSchema } from 'elysia'

export const RemotefollowModel = {
  RemoteFollowBody: t.Object({ account: t.Optional(t.String()) }),
  RemoteFollowResponse200: t.Object({ redirectUrl: t.Optional(t.String()) }),
} as const

export type RemotefollowModel = {
  [k in keyof typeof RemotefollowModel]: UnwrapSchema<(typeof RemotefollowModel)[k]>
}
