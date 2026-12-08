import { t, type UnwrapSchema } from 'elysia'

export const RemoteHealthModel = {
  remoteHealthParams: t.Object({ remote: t.String() }),
  remoteHealthResponse200: t.Object({}),
} as const

export type RemoteHealthModel = {
  [k in keyof typeof RemoteHealthModel]: UnwrapSchema<(typeof RemoteHealthModel)[k]>
}
