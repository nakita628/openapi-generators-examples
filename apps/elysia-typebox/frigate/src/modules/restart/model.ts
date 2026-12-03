import { t, type UnwrapSchema } from 'elysia'

export const RestartModel = { restart_restart_postResponse200: t.Unknown() } as const

export type RestartModel = {
  [k in keyof typeof RestartModel]: UnwrapSchema<(typeof RestartModel)[k]>
}
