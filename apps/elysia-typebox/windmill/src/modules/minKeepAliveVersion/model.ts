import { t, type UnwrapSchema } from 'elysia'

export const MinKeepAliveVersionModel = {
  getMinKeepAliveVersionResponse200: t.Object({
    worker: t.String({ description: 'minimum version for normal workers' }),
    agent: t.String({ description: 'minimum version for agent workers' }),
  }),
} as const

export type MinKeepAliveVersionModel = {
  [k in keyof typeof MinKeepAliveVersionModel]: UnwrapSchema<(typeof MinKeepAliveVersionModel)[k]>
}
