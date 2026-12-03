import { t, type UnwrapSchema } from 'elysia'

export const DaemonsModel = {
  getDaemonTokenParams: t.Object({ daemon: t.String() }),
  getDaemonTokenResponse200: t.Object({ token: t.String() }),
} as const

export type DaemonsModel = {
  [k in keyof typeof DaemonsModel]: UnwrapSchema<(typeof DaemonsModel)[k]>
}
