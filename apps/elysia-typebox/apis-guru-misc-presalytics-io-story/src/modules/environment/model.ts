import { t, type UnwrapSchema } from 'elysia'

export const EnvironmentModel = { get_environmentResponse200: t.Object({}) } as const

export type EnvironmentModel = {
  [k in keyof typeof EnvironmentModel]: UnwrapSchema<(typeof EnvironmentModel)[k]>
}
