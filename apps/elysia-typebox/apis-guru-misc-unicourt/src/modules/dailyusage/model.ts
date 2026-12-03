import { t, type UnwrapSchema } from 'elysia'

export const DailyusageModel = { getDailyUsageByDateParams: t.Object({ date: t.Date() }) } as const

export type DailyusageModel = {
  [k in keyof typeof DailyusageModel]: UnwrapSchema<(typeof DailyusageModel)[k]>
}
