import { t, type UnwrapSchema } from 'elysia'

export const CoreVersionsModel = {
  core_versionsResponse200: t.Array(t.String(), {
    title: 'Response Core Versions Core Versions Get',
  }),
} as const

export type CoreVersionsModel = {
  [k in keyof typeof CoreVersionsModel]: UnwrapSchema<(typeof CoreVersionsModel)[k]>
}
