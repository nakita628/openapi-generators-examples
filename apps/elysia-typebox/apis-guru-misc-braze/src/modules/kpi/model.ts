import { t, type UnwrapSchema } from 'elysia'

export const KpiModel = {
  dailyActiveUsersByDateQuery: t.Object({
    length: t.Optional(t.String({ example: '10' })),
    ending_at: t.Optional(t.String({ example: '2018-06-28T23:59:59-5:00' })),
    app_id: t.Optional(t.String({ example: '{{app_identifier}}' })),
  }),
  monthlyActiveUsersForLast30DaysQuery: t.Object({
    length: t.Optional(t.String({ example: '7' })),
    ending_at: t.Optional(t.String({ example: '2018-06-28T23:59:59-05:00' })),
    app_id: t.Optional(t.String({ example: '{{app_identifier}}' })),
  }),
  dailyNewUsersByDateQuery: t.Object({
    length: t.Optional(t.String({ example: '14' })),
    ending_at: t.Optional(t.String({ example: '2018-06-28T23:59:59-5:00' })),
    app_id: t.Optional(t.String({ example: '{{app_identifier}}' })),
  }),
  kpIsForDailyAppUninstallsByDateQuery: t.Object({
    length: t.Optional(t.String({ example: '14' })),
    ending_at: t.Optional(t.String({ example: '2018-06-28T23:59:59-5:00' })),
    app_id: t.Optional(t.String({ example: '{{app_identifier}}' })),
  }),
} as const

export type KpiModel = { [k in keyof typeof KpiModel]: UnwrapSchema<(typeof KpiModel)[k]> }
