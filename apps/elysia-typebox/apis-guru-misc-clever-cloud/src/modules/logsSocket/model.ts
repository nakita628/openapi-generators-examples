import { t, type UnwrapSchema } from 'elysia'

export const LogsSocketModel = {
  getLogsSocketByAppIdParams: t.Object({ appId: t.String() }),
} as const

export type LogsSocketModel = {
  [k in keyof typeof LogsSocketModel]: UnwrapSchema<(typeof LogsSocketModel)[k]>
}
